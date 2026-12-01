<?php
declare(strict_types=1);

/*
 * Copy this file to a location OUTSIDE public_html, for example:
 * /home/ACCOUNT/sportsbarn-config.php
 * Then fill in the values supplied by your hosting control panel.
 */
return [
    'db_host' => 'localhost',
    'db_name' => 'REPLACE_WITH_DATABASE_NAME',
    'db_user' => 'REPLACE_WITH_DATABASE_USER',
    'db_pass' => 'REPLACE_WITH_DATABASE_PASSWORD',
    'upload_dir' => __DIR__ . '/public_html/uploads',
    'upload_url' => '/uploads',
    'allowed_origins' => [],
];
