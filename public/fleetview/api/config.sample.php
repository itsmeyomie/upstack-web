<?php
// Copy this file to config.php ON THE SERVER and fill it in. config.php is never committed to Git.
return [
    // MySQL database created in DirectAdmin → MySQL Management.
    'db' => [
        'host' => 'localhost',
        'name' => 'quickbox_fleetview',
        'user' => 'quickbox_fleetview',
        'pass' => 'CHANGE_ME',
    ],

    // Where the FleetView app is served (used in password-reset emails).
    'app_url' => 'https://www.upstack.co.ke/fleetview',

    // Sender for password-reset and upgrade emails. Use a mailbox on this hosting.
    'mail_from' => 'FleetView <noreply@upstack.co.ke>',

    // Who receives "please upgrade my plan" requests.
    'support_email' => 'info@upstack.co.ke',

    // Accounts with these emails get the Platform admin page (manage all companies).
    'platform_admin_emails' => ['info@upstack.co.ke'],

    // Other sites/apps allowed to call the API (the Android app and local development).
    'allowed_origins' => ['http://localhost:4200', 'https://localhost', 'capacitor://localhost'],

    // One-time installer key. Set a long random value, open
    //   /fleetview/api/setup?key=THAT_VALUE
    // once to create the tables and the first admin, then set this back to ''.
    'setup_key' => '',

    'trial_days' => 14,
    'session_days' => 30,
];
