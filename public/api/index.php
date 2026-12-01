<?php
declare(strict_types=1);

$configPath = dirname(__DIR__, 2) . '/sportsbarn-config.php';
if (!is_file($configPath)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'CMS is not configured. Follow the deployment guide.']);
    exit;
}
$config = require $configPath;
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
session_name('sportsbarn_admin');
session_set_cookie_params(['httponly'=>true,'secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off','samesite'=>'Strict','path'=>'/']);
session_start();

function db(): PDO {
    global $config;
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $dsn = 'mysql:host='.$config['db_host'].';dbname='.$config['db_name'].';charset=utf8mb4';
    $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
        PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES=>false
    ]);
    return $pdo;
}
function respond(array $data, int $status=200): never {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
    exit;
}
function body(): array {
    $raw=file_get_contents('php://input');
    $data=json_decode($raw ?: '[]', true);
    return is_array($data) ? $data : [];
}
function require_admin(): void {
    if (empty($_SESSION['admin_id'])) respond(['error'=>'Authentication required.'],401);
}
function require_csrf(): void {
    $data=body();
    $token=$_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($data['csrf'] ?? '');
    if (empty($_SESSION['csrf']) || !hash_equals($_SESSION['csrf'], (string)$token)) respond(['error'=>'Security token expired. Refresh and try again.'],419);
}
function read_content(): array {
    $rows=db()->query('SELECT content_key, content_json FROM site_content')->fetchAll();
    $result=[];
    foreach($rows as $row){$decoded=json_decode($row['content_json'],true);$result[$row['content_key']]=$decoded ?? null;}
    return $result;
}
$method=$_SERVER['REQUEST_METHOD'] ?? 'GET';
$action=$_GET['action'] ?? '';
try {
    if ($method==='GET' && $action==='bootstrap') {
        $content=read_content();
        $gallery=db()->query('SELECT id,image_path,alt_text,sort_order FROM gallery_images WHERE is_featured=1 ORDER BY sort_order,id')->fetchAll();
        $events=$content['events'] ?? db()->query('SELECT id,title,event_date,summary,booking_url FROM site_events WHERE is_published=1 ORDER BY event_date')->fetchAll();
        respond(['content'=>$content,'gallery'=>$gallery,'events'=>$events]);
    }
    if ($method==='GET' && $action==='session') {
        if (empty($_SESSION['csrf'])) $_SESSION['csrf']=bin2hex(random_bytes(32));
        respond(['authenticated'=>!empty($_SESSION['admin_id']),'username'=>$_SESSION['username'] ?? null,'csrf'=>$_SESSION['csrf']]);
    }
    if ($method==='POST' && $action==='login') {
        require_csrf(); $data=body();
        $stmt=db()->prepare('SELECT id,username,password_hash FROM admin_users WHERE username=? LIMIT 1');
        $stmt->execute([trim((string)($data['username'] ?? ''))]); $user=$stmt->fetch();
        if (!$user || !password_verify((string)($data['password'] ?? ''),$user['password_hash'])) respond(['error'=>'Username or password was not recognised.'],401);
        session_regenerate_id(true); $_SESSION['admin_id']=(int)$user['id']; $_SESSION['username']=$user['username']; $_SESSION['csrf']=bin2hex(random_bytes(32));
        db()->prepare('UPDATE admin_users SET last_login_at=NOW() WHERE id=?')->execute([$user['id']]);
        respond(['authenticated'=>true,'username'=>$user['username'],'csrf'=>$_SESSION['csrf']]);
    }
    if ($method==='POST' && $action==='logout') {
        require_admin(); require_csrf(); $_SESSION=[]; session_regenerate_id(true); $_SESSION['csrf']=bin2hex(random_bytes(32)); respond(['authenticated'=>false]);
    }
    if ($method==='POST' && $action==='save') {
        require_admin(); require_csrf(); $data=body(); $key=(string)($data['key'] ?? ''); $allowed=['campaign','featured_activities','page_content','site_settings','events'];
        if (!in_array($key,$allowed,true)) respond(['error'=>'This content area cannot be edited.'],400);
        $json=json_encode($data['value'] ?? null,JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
        if ($json===false || strlen($json)>2000000) respond(['error'=>'Content is invalid or too large.'],400);
        $stmt=db()->prepare('INSERT INTO site_content(content_key,content_json) VALUES(?,?) ON DUPLICATE KEY UPDATE content_json=VALUES(content_json)');
        $stmt->execute([$key,$json]); respond(['saved'=>true,'key'=>$key]);
    }
    if ($method==='POST' && $action==='upload') {
        require_admin(); require_csrf();
        if (empty($_FILES['image']) || $_FILES['image']['error']!==UPLOAD_ERR_OK) respond(['error'=>'Choose an image to upload.'],400);
        $file=$_FILES['image']; if ($file['size']>8*1024*1024) respond(['error'=>'Image must be 8MB or smaller.'],400);
        $mime=(new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
        $types=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
        if (!isset($types[$mime])) respond(['error'=>'Only JPG, PNG and WebP images are accepted.'],415);
        $dir=rtrim($config['upload_dir'],'/');
        if (!is_dir($dir) && !mkdir($dir,0755,true)) respond(['error'=>'Upload directory is unavailable.'],500);
        $name=bin2hex(random_bytes(16)).'.'.$types[$mime];
        if (!move_uploaded_file($file['tmp_name'],$dir.'/'.$name)) respond(['error'=>'Image could not be saved.'],500);
        $path=rtrim($config['upload_url'],'/').'/'.$name;
        $alt=mb_substr(trim((string)($_POST['alt_text'] ?? '')),0,255);
        $stmt=db()->prepare('INSERT INTO gallery_images(image_path,alt_text,sort_order) VALUES(?,?,0)');
        $stmt->execute([$path,$alt]); respond(['uploaded'=>true,'path'=>$path,'id'=>(int)db()->lastInsertId()]);
    }
    if ($method==='POST' && $action==='gallery-delete') {
        require_admin(); require_csrf(); $data=body(); $id=(int)($data['id'] ?? 0);
        if ($id<1) respond(['error'=>'Image not found.'],400);
        $stmt=db()->prepare('SELECT image_path FROM gallery_images WHERE id=? LIMIT 1'); $stmt->execute([$id]); $image=$stmt->fetch();
        if (!$image) respond(['error'=>'Image not found.'],404);
        $prefix=rtrim((string)$config['upload_url'],'/').'/'; $path=(string)$image['image_path'];
        if (str_starts_with($path,$prefix)) {
            $file=rtrim($config['upload_dir'],'/').'/'.basename($path);
            if (is_file($file)) @unlink($file);
        }
        db()->prepare('DELETE FROM gallery_images WHERE id=?')->execute([$id]);
        respond(['deleted'=>true]);
    }
    respond(['error'=>'Endpoint not found.'],404);
} catch (Throwable $e) {
    error_log('Sports Barn CMS error: '.$e->getMessage());
    respond(['error'=>'The request could not be completed. Check the server configuration.'],500);
}
