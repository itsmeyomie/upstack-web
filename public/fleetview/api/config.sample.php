<?php
// FleetView server settings.
// On the server, copy this file to config.php (same folder) and replace PASTE_DATABASE_PASSWORD_HERE
// with the database password. config.php is never committed to Git and the web can't open it.
// The database tables are created automatically the first time the API connects.
return [
    // MySQL database created in DirectAdmin → Databases.
    'db' => [
        'host' => 'localhost',
        'name' => 'quickbox_fleetview',
        'user' => 'quickbox_fleetview',
        'pass' => 'PASTE_DATABASE_PASSWORD_HERE',
    ],

    // Where the FleetView app is served (used in password-reset emails).
    'app_url' => 'https://www.upstack.co.ke/fleetview',

    // Sender for password-reset and upgrade emails.
    'mail_from' => 'FleetView <noreply@upstack.co.ke>',

    // Who receives "please upgrade my plan" requests.
    'support_email' => 'info@upstack.co.ke',

    // Accounts with these emails get the Platform admin page (manage all companies).
    'platform_admin_emails' => ['devyomie@gmail.com'],

    // Other sites/apps allowed to call the API (the Android app and local development).
    'allowed_origins' => ['http://localhost:4200', 'https://localhost', 'capacitor://localhost'],

    // Optional: set a long random value to allow /fleetview/api/setup?key=THAT_VALUE (re-creates
    // any missing tables). Leave empty normally.
    'setup_key' => '',

    'trial_days' => 14,
    'session_days' => 30,
];
