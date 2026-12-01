<?php
// Run from the command line only: php create-admin.php USERNAME
// Paste the generated SQL into phpMyAdmin, then delete this file from your server.
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$username=$argv[1] ?? '';
if (!preg_match('/^[a-zA-Z0-9_.-]{3,80}$/',$username)) { fwrite(STDERR,"Usage: php create-admin.php USERNAME\n"); exit(1); }
$password=bin2hex(random_bytes(12));
$hash=password_hash($password,PASSWORD_DEFAULT);
echo "INSERT INTO admin_users(username,password_hash) VALUES(".var_export($username,true).",".var_export($hash,true).");\n";
echo "Temporary password (copy now): ".$password."\n";
