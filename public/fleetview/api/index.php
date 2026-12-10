<?php
// FleetView API — one entry point. Routes:
//
//   POST /auth/register          new company + its Super Admin, signs in
//   POST /auth/login             email + password → session token
//   POST /auth/logout
//   GET  /auth/me                signed-in user + company
//   POST /auth/forgot            emails a password-reset link
//   POST /auth/reset             sets a new password from that link
//   POST /auth/change-password
//   GET  /data                   every record of the company (the app loads this once after sign-in)
//   POST /records/{collection}       create a record
//   PUT  /records/{collection}/{id}  replace a record
//   DELETE /records/{collection}/{id}
//   GET  /changes?since=...      what changed since the last call (the app polls this for live updates)
//   POST /webhooks/{id}/test     send a test ping to one webhook
//   POST /notifications/read-all
//   POST /users                  add a user (Super Admin)
//   PUT  /users/{id}             change role / details / active (Super Admin)
//   PUT  /company                name, colour, currency/units/dates/time zone (Super Admin)
//   POST /company/upgrade-request
//   GET  /platform/companies     platform admin: every company
//   PUT  /platform/companies/{id}
//   GET  /setup?key=...          one-time installer (tables + first admin)
//   GET  /health

declare(strict_types=1);

require __DIR__ . '/lib/core.php';
require __DIR__ . '/lib/live.php';

set_exception_handler(function (Throwable $e): void {
    if ($e instanceof HttpError) {
        json_out(['error' => $e->getMessage()], $e->status);
        return;
    }
    error_log('[fleetview] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    json_out(['error' => 'Something went wrong on the server. Please try again.'], 500);
});

handle_cors();

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$base = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
if ($base !== '' && strpos($path, $base) === 0) {
    $path = substr($path, strlen($base));
}
$path = '/' . trim($path, '/');
$parts = $path === '/' ? [] : explode('/', trim($path, '/'));
$route = $method . ' ' . ($parts[0] ?? '') . (isset($parts[1]) ? '/' . $parts[1] : '');

switch (true) {
    case $route === 'GET health':
        json_out(['ok' => true, 'php' => PHP_VERSION, 'time' => now()]);
        break;

    case $route === 'GET setup':
        setup();
        break;

    case $route === 'POST auth/register':
        register();
        break;

    case $route === 'POST auth/login':
        login();
        break;

    case $route === 'POST auth/logout':
        $t = bearer_token();
        if ($t) {
            q('DELETE FROM fv_sessions WHERE token_hash = ?', [hash('sha256', $t)]);
        }
        json_out(['ok' => true]);
        break;

    case $route === 'GET auth/me':
        $u = require_user();
        json_out(['user' => user_json($u)] + company_json(company_row($u['company_id'])));
        break;

    case $route === 'POST auth/forgot':
        forgot_password();
        break;

    case $route === 'POST auth/reset':
        reset_password();
        break;

    case $route === 'POST auth/change-password':
        change_password();
        break;

    case $route === 'GET data':
        load_data();
        break;

    case $route === 'GET changes':
        load_changes();
        break;

    case $method === 'POST' && ($parts[0] ?? '') === 'webhooks' && count($parts) === 3 && $parts[2] === 'test':
        test_webhook($parts[1]);
        break;

    case $method === 'POST' && ($parts[0] ?? '') === 'records' && count($parts) === 2:
        save_record($parts[1], null);
        break;

    case $method === 'PUT' && ($parts[0] ?? '') === 'records' && count($parts) === 3:
        save_record($parts[1], $parts[2]);
        break;

    case $method === 'DELETE' && ($parts[0] ?? '') === 'records' && count($parts) === 3:
        delete_record($parts[1], $parts[2]);
        break;

    case $route === 'POST notifications/read-all':
        read_all_notifications();
        break;

    case $route === 'POST users':
        add_user();
        break;

    case $method === 'PUT' && ($parts[0] ?? '') === 'users' && count($parts) === 2:
        update_user($parts[1]);
        break;

    case $route === 'PUT company':
        // Rename the company, set its colour and/or its currency, units, dates and time zone (Super Admin).
        $u = require_user();
        require_role($u, [SA]);
        $c = company_row($u['company_id']);
        $b = body();
        $name = array_key_exists('name', $b) ? str_field($b, 'name', 160) : $c['name'];
        q(
            'UPDATE fv_companies SET name = ?, brand_color = ?, locale = ? WHERE id = ?',
            [$name, brand_color_field($b, $c['brand_color']), locale_field($b, $c['locale'] ?? null), $u['company_id']]
        );
        json_out(company_json(company_row($u['company_id'])));
        break;

    case $route === 'POST company/upgrade-request':
        upgrade_request();
        break;

    case $route === 'GET platform/companies':
        platform_companies();
        break;

    case $method === 'PUT' && ($parts[0] ?? '') === 'platform' && ($parts[1] ?? '') === 'companies' && count($parts) === 3:
        platform_update_company($parts[2]);
        break;

    default:
        throw new HttpError(404, 'Not found.');
}

// ============================================================ auth

function register(): void
{
    $b = body();
    $company = str_field($b, 'company', 160);
    $fullName = str_field($b, 'fullName', 160);
    $email = valid_email(str_field($b, 'email'));
    $password = valid_password((string) ($b['password'] ?? ''));
    // Optional: the browser suggests currency, units, dates and time zone for the user's country.
    $locale = locale_field($b, null);

    if (q('SELECT 1 FROM fv_users WHERE email = ?', [$email])->fetch()) {
        throw new HttpError(409, 'An account with that email already exists.');
    }

    $companyId = new_id('org');
    $userId = new_id('user');
    $trialDays = (int) (config()['trial_days'] ?? 14);

    db()->beginTransaction();
    q(
        "INSERT INTO fv_companies (id, name, plan_id, status, trial_ends_at, locale, created_at)
         VALUES (?, ?, 'GROWTH', 'TRIALING', DATE_ADD(CURDATE(), INTERVAL ? DAY), ?, NOW())",
        [$companyId, $company, $trialDays, $locale]
    );
    q(
        "INSERT INTO fv_users (id, company_id, email, password_hash, full_name, role, department, active, created_at, updated_at, created_by)
         VALUES (?, ?, ?, ?, ?, 'SUPER_ADMIN', 'Administration', 1, NOW(), NOW(), 'self-signup')",
        [$userId, $companyId, $email, password_hash($password, PASSWORD_DEFAULT), $fullName]
    );
    db()->commit();

    $token = create_session($userId);
    $u = q('SELECT * FROM fv_users WHERE id = ?', [$userId])->fetch();
    json_out(['token' => $token, 'user' => user_json($u)] + company_json(company_row($companyId)), 201);
}

function login(): void
{
    $b = body();
    $email = strtolower(trim((string) ($b['email'] ?? '')));
    $password = (string) ($b['password'] ?? '');
    $ip = client_ip();

    // Slow down guessing: at most 10 failed tries per email or 30 per IP in 15 minutes.
    $byEmail = (int) q('SELECT COUNT(*) FROM fv_login_attempts WHERE email = ? AND attempted_at > DATE_SUB(NOW(), INTERVAL 15 MINUTE)', [$email])->fetchColumn();
    $byIp = (int) q('SELECT COUNT(*) FROM fv_login_attempts WHERE ip = ? AND attempted_at > DATE_SUB(NOW(), INTERVAL 15 MINUTE)', [$ip])->fetchColumn();
    if ($byEmail >= 10 || $byIp >= 30) {
        throw new HttpError(429, 'Too many sign-in attempts. Wait 15 minutes and try again.');
    }

    $u = $email !== '' ? q('SELECT * FROM fv_users WHERE email = ?', [$email])->fetch() : false;
    if (!$u || !password_verify($password, $u['password_hash'])) {
        q('INSERT INTO fv_login_attempts (ip, email, attempted_at) VALUES (?, ?, NOW())', [$ip, substr($email, 0, 190)]);
        throw new HttpError(401, 'Incorrect email or password.');
    }
    if ((int) $u['active'] !== 1) {
        throw new HttpError(403, 'This account has been deactivated.');
    }
    if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) {
        q('UPDATE fv_users SET password_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $u['id']]);
    }
    q('DELETE FROM fv_login_attempts WHERE email = ?', [$email]);

    $token = create_session($u['id']);
    $u = q('SELECT * FROM fv_users WHERE id = ?', [$u['id']])->fetch();
    json_out(['token' => $token, 'user' => user_json($u)] + company_json(company_row($u['company_id'])));
}

function forgot_password(): void
{
    $email = strtolower(trim((string) (body()['email'] ?? '')));
    $u = filter_var($email, FILTER_VALIDATE_EMAIL) ? q('SELECT * FROM fv_users WHERE email = ? AND active = 1', [$email])->fetch() : false;
    if ($u) {
        $token = bin2hex(random_bytes(32));
        q('INSERT INTO fv_password_resets (token_hash, user_id, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 1 HOUR))', [hash('sha256', $token), $u['id']]);
        $link = rtrim((string) config()['app_url'], '/') . '/auth/reset-password?token=' . $token;
        send_mail(
            $u['email'],
            'Reset your FleetView password',
            "Hello {$u['full_name']},\n\nSomeone (hopefully you) asked to reset your FleetView password.\n"
            . "Open this link within one hour to choose a new password:\n\n$link\n\n"
            . "If you did not ask for this, you can ignore this email; your password stays the same.\n\nFleetView by Upstack Kenya"
        );
    }
    // Same answer whether or not the account exists, so emails can't be discovered this way.
    json_out(['ok' => true]);
}

function reset_password(): void
{
    $b = body();
    $token = strtolower((string) ($b['token'] ?? ''));
    $password = valid_password((string) ($b['password'] ?? ''));
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) {
        throw new HttpError(400, 'This reset link is not valid.');
    }
    $row = q('SELECT * FROM fv_password_resets WHERE token_hash = ? AND used = 0 AND expires_at > NOW()', [hash('sha256', $token)])->fetch();
    if (!$row) {
        throw new HttpError(400, 'This reset link has expired or was already used. Ask for a new one.');
    }
    q('UPDATE fv_users SET password_hash = ?, updated_at = NOW() WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $row['user_id']]);
    q('UPDATE fv_password_resets SET used = 1 WHERE token_hash = ?', [$row['token_hash']]);
    q('DELETE FROM fv_sessions WHERE user_id = ?', [$row['user_id']]); // sign out everywhere
    json_out(['ok' => true]);
}

function change_password(): void
{
    $u = require_user();
    $b = body();
    if (!password_verify((string) ($b['currentPassword'] ?? ''), $u['password_hash'])) {
        throw new HttpError(401, 'Your current password is not correct.');
    }
    $pw = valid_password((string) ($b['newPassword'] ?? ''));
    q('UPDATE fv_users SET password_hash = ?, updated_at = NOW() WHERE id = ?', [password_hash($pw, PASSWORD_DEFAULT), $u['id']]);
    json_out(['ok' => true]);
}

function send_mail(string $to, string $subject, string $text): void
{
    $from = (string) (config()['mail_from'] ?? 'FleetView <noreply@upstack.co.ke>');
    $headers = "From: $from\r\nContent-Type: text/plain; charset=UTF-8\r\nX-Mailer: FleetView";
    if (!@mail($to, $subject, $text, $headers)) {
        error_log("[fleetview] could not send mail to $to");
    }
}

// ============================================================ data

function load_data(): void
{
    $u = require_user();
    $out = [];
    foreach (array_keys(collection_rules()) as $c) {
        $out[$c] = [];
    }
    $rows = q('SELECT collection, data FROM fv_records WHERE company_id = ? ORDER BY created_at', [$u['company_id']]);
    while ($r = $rows->fetch()) {
        $doc = json_decode($r['data'], true);
        if (!is_array($doc) || !isset($out[$r['collection']])) {
            continue;
        }
        // Each person only receives their own notifications; webhooks are for managers.
        if (!can_see($r['collection'], $doc, $u)) {
            continue;
        }
        $out[$r['collection']][] = $doc;
    }
    $users = q('SELECT * FROM fv_users WHERE company_id = ? ORDER BY created_at', [$u['company_id']])->fetchAll();
    $out['users'] = array_map('user_json', $users);
    json_out($out);
}

function save_record(string $collection, ?string $id): void
{
    $u = require_user();
    $rules = collection_rules();
    if (!isset($rules[$collection])) {
        throw new HttpError(404, 'Unknown collection.');
    }
    $doc = body();
    if (array_keys($doc) === range(0, count($doc) - 1) && count($doc) > 0) {
        throw new HttpError(400, 'A record must be a JSON object.');
    }
    $docId = $id ?? (isset($doc['id']) && is_string($doc['id']) ? $doc['id'] : new_id(substr($collection, 0, 3)));
    if (!preg_match('/^[A-Za-z0-9_.:-]{1,80}$/', $docId)) {
        throw new HttpError(422, 'Invalid record id.');
    }
    $doc['id'] = $docId;

    $existing = q('SELECT data FROM fv_records WHERE company_id = ? AND collection = ? AND id = ?', [$u['company_id'], $collection, $docId])->fetch();
    $isUpdate = (bool) $existing;
    require_role($u, $rules[$collection][$isUpdate ? 'update' : 'create']);

    if ($collection === 'notifications' && $isUpdate) {
        $old = json_decode($existing['data'], true) ?: [];
        if (($old['userId'] ?? null) !== $u['id']) {
            throw new HttpError(403, 'You can only change your own notifications.');
        }
    }

    if ($collection === 'vehicles' && !$isUpdate) {
        $c = company_row($u['company_id']);
        if ((int) $c['suspended'] === 1) {
            throw new HttpError(403, 'This company is suspended. Contact Upstack to restore it.');
        }
        $limit = PLAN_LIMITS[effective_plan($c)]['vehicles'];
        $count = (int) q("SELECT COUNT(*) FROM fv_records WHERE company_id = ? AND collection = 'vehicles'", [$u['company_id']])->fetchColumn();
        if ($count >= $limit) {
            throw new HttpError(403, "Your plan allows $limit vehicles. Upgrade to add more.");
        }
    }

    $old = $isUpdate ? (json_decode($existing['data'], true) ?: []) : null;
    $approvalEvent = null;
    if ($collection === 'approvals') {
        $approvalEvent = guard_approval($doc, $old, $u);
    } elseif ($collection === 'webhooks') {
        guard_webhook($doc);
    }

    $json = json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($isUpdate) {
        q(
            'UPDATE fv_records SET data = ?, updated_at = NOW(), updated_by = ? WHERE company_id = ? AND collection = ? AND id = ?',
            [$json, $u['id'], $u['company_id'], $collection, $docId]
        );
    } else {
        q(
            'INSERT INTO fv_records (company_id, collection, id, data, created_at, updated_at, updated_by) VALUES (?, ?, ?, ?, NOW(), NOW(), ?)',
            [$u['company_id'], $collection, $docId, $json, $u['id']]
        );
    }

    if ($approvalEvent) {
        notify_approval($approvalEvent, $doc, $u);
        queue_webhook($u['company_id'], $approvalEvent, $doc);
    }
    if (!in_array($collection, ['notifications', 'approvals', 'webhooks', 'webhookDeliveries', 'settings'], true)) {
        queue_webhook($u['company_id'], $isUpdate ? 'record.updated' : 'record.created', record_event_data($collection, $doc));
    }
    json_out($doc, $isUpdate ? 200 : 201);
}

/**
 * Deletes a record. Deleting a vehicle also deletes every record that belongs to it
 * (fuel, mileage, trips, services, repairs, tyres, insurance, expenses, documents …).
 * Replies with the ids removed per collection so the app can drop them too.
 */
function delete_record(string $collection, string $id): void
{
    $u = require_user();
    $rules = collection_rules();
    if (!isset($rules[$collection]) || $collection === 'notifications') {
        throw new HttpError(404, 'Unknown collection.');
    }
    require_role($u, delete_roles($collection));
    $found = q('SELECT 1 FROM fv_records WHERE company_id = ? AND collection = ? AND id = ?', [$u['company_id'], $collection, $id])->fetch();
    if (!$found) {
        throw new HttpError(404, 'That record no longer exists.');
    }

    $removed = [$collection => [$id]];
    $deletedDoc = json_decode((string) q('SELECT data FROM fv_records WHERE company_id = ? AND collection = ? AND id = ?', [$u['company_id'], $collection, $id])->fetchColumn(), true) ?: ['id' => $id];
    db()->beginTransaction();
    q('DELETE FROM fv_records WHERE company_id = ? AND collection = ? AND id = ?', [$u['company_id'], $collection, $id]);
    if ($collection === 'vehicles') {
        $rows = q(
            "SELECT collection, id, data FROM fv_records WHERE company_id = ? AND collection NOT IN ('vehicles', 'notifications')",
            [$u['company_id']]
        )->fetchAll();
        foreach ($rows as $r) {
            $doc = json_decode($r['data'], true);
            if (is_array($doc) && ($doc['vehicleId'] ?? null) === $id) {
                q('DELETE FROM fv_records WHERE company_id = ? AND collection = ? AND id = ?', [$u['company_id'], $r['collection'], $r['id']]);
                $removed[$r['collection']][] = $r['id'];
            }
        }
    }
    foreach ($removed as $c => $ids) {
        foreach ($ids as $rid) {
            record_deletion($u['company_id'], $c, (string) $rid);
        }
    }
    db()->commit();
    if (!in_array($collection, ['notifications', 'approvals', 'webhooks', 'webhookDeliveries', 'settings'], true)) {
        queue_webhook($u['company_id'], 'record.deleted', record_event_data($collection, $deletedDoc) + ['alsoRemoved' => $removed]);
    }
    json_out(['removed' => $removed]);
}

function read_all_notifications(): void
{
    $u = require_user();
    $rows = q("SELECT id, data FROM fv_records WHERE company_id = ? AND collection = 'notifications'", [$u['company_id']])->fetchAll();
    foreach ($rows as $r) {
        $doc = json_decode($r['data'], true) ?: [];
        if (($doc['userId'] ?? null) === $u['id'] && empty($doc['read'])) {
            $doc['read'] = true;
            q(
                "UPDATE fv_records SET data = ?, updated_at = NOW(), updated_by = ? WHERE company_id = ? AND collection = 'notifications' AND id = ?",
                [json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), $u['id'], $u['company_id'], $r['id']]
            );
        }
    }
    json_out(['ok' => true]);
}

// ============================================================ users

function add_user(): void
{
    $me = require_user();
    require_role($me, [SA]);
    $b = body();
    $c = company_row($me['company_id']);
    if ((int) $c['suspended'] === 1) {
        throw new HttpError(403, 'This company is suspended. Contact Upstack to restore it.');
    }
    $limit = PLAN_LIMITS[effective_plan($c)]['users'];
    $count = (int) q('SELECT COUNT(*) FROM fv_users WHERE company_id = ? AND platform_admin = 0', [$me['company_id']])->fetchColumn();
    if ($count >= $limit) {
        throw new HttpError(403, "Your plan allows $limit users. Upgrade to add more.");
    }

    $email = valid_email(str_field($b, 'email'));
    if (q('SELECT 1 FROM fv_users WHERE email = ?', [$email])->fetch()) {
        throw new HttpError(409, 'Someone already uses that email address.');
    }
    $role = str_field($b, 'role', 20);
    if (!in_array($role, ROLES, true)) {
        throw new HttpError(422, 'Unknown role.');
    }
    // The admin can set the first password; otherwise one is generated and shown once.
    $given = (string) ($b['password'] ?? '');
    $password = $given !== '' ? valid_password($given) : temp_password();

    $id = new_id('user');
    q(
        'INSERT INTO fv_users (id, company_id, email, password_hash, full_name, role, phone, department, active, created_at, updated_at, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, NOW(), NOW(), ?)',
        [
            $id, $me['company_id'], $email, password_hash($password, PASSWORD_DEFAULT),
            str_field($b, 'fullName', 160), $role,
            str_field($b, 'phone', 40, false) ?: null, str_field($b, 'department', 120, false) ?: null,
            $me['id'],
        ]
    );
    $u = q('SELECT * FROM fv_users WHERE id = ?', [$id])->fetch();
    json_out(['user' => user_json($u), 'initialPassword' => $given === '' ? $password : null], 201);
}

function update_user(string $id): void
{
    $me = require_user();
    require_role($me, [SA]);
    $u = q('SELECT * FROM fv_users WHERE id = ? AND company_id = ?', [$id, $me['company_id']])->fetch();
    if (!$u) {
        throw new HttpError(404, 'User not found.');
    }
    $b = body();
    $role = isset($b['role']) ? (string) $b['role'] : $u['role'];
    if (!in_array($role, ROLES, true)) {
        throw new HttpError(422, 'Unknown role.');
    }
    $active = array_key_exists('active', $b) ? ($b['active'] ? 1 : 0) : (int) $u['active'];
    if ($id === $me['id'] && ($role !== SA || $active !== 1)) {
        throw new HttpError(422, "You can't remove your own admin access.");
    }
    q(
        'UPDATE fv_users SET full_name = ?, role = ?, phone = ?, department = ?, active = ?, updated_at = NOW() WHERE id = ?',
        [
            isset($b['fullName']) ? str_field($b, 'fullName', 160) : $u['full_name'],
            $role,
            array_key_exists('phone', $b) ? (str_field($b, 'phone', 40, false) ?: null) : $u['phone'],
            array_key_exists('department', $b) ? (str_field($b, 'department', 120, false) ?: null) : $u['department'],
            $active,
            $id,
        ]
    );
    if ($active !== 1) {
        q('DELETE FROM fv_sessions WHERE user_id = ?', [$id]);
    }
    json_out(user_json(q('SELECT * FROM fv_users WHERE id = ?', [$id])->fetch()));
}

function temp_password(): string
{
    $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    $out = '';
    for ($i = 0; $i < 12; $i++) {
        $out .= $alphabet[random_int(0, strlen($alphabet) - 1)];
    }
    return $out;
}

// ============================================================ plans and the platform admin

function upgrade_request(): void
{
    $u = require_user();
    require_role($u, [SA]);
    $plan = (string) (body()['planId'] ?? '');
    if (!isset(PLAN_LIMITS[$plan])) {
        throw new HttpError(422, 'Unknown plan.');
    }
    q('UPDATE fv_companies SET requested_plan = ?, requested_at = NOW() WHERE id = ?', [$plan, $u['company_id']]);
    $c = company_row($u['company_id']);
    $note = trim((string) (body()['message'] ?? ''));
    send_mail(
        (string) (config()['support_email'] ?? 'info@upstack.co.ke'),
        "FleetView upgrade request: {$c['name']} → $plan",
        "Company: {$c['name']} ({$c['id']})\nRequested plan: $plan\nCurrent plan: {$c['plan_id']} ({$c['status']})\n"
        . "Requested by: {$u['full_name']} <{$u['email']}>" . ($u['phone'] ? ", {$u['phone']}" : '') . "\n"
        . ($note !== '' ? "\nMessage:\n$note\n" : '')
        . "\nSwitch the plan in FleetView → Platform once payment is received."
    );
    json_out(company_json($c));
}

function platform_companies(): void
{
    $u = require_user();
    require_platform_admin($u);
    $rows = q(
        "SELECT c.*,
            (SELECT COUNT(*) FROM fv_users x WHERE x.company_id = c.id AND x.platform_admin = 0) AS user_count,
            (SELECT COUNT(*) FROM fv_records r WHERE r.company_id = c.id AND r.collection = 'vehicles') AS vehicle_count,
            (SELECT x.full_name FROM fv_users x WHERE x.company_id = c.id AND x.role = 'SUPER_ADMIN' ORDER BY x.created_at LIMIT 1) AS owner_name,
            (SELECT x.email FROM fv_users x WHERE x.company_id = c.id AND x.role = 'SUPER_ADMIN' ORDER BY x.created_at LIMIT 1) AS owner_email,
            (SELECT MAX(x.last_login_at) FROM fv_users x WHERE x.company_id = c.id) AS last_active
         FROM fv_companies c ORDER BY c.created_at DESC"
    )->fetchAll();
    json_out(array_map(function (array $c): array {
        return company_json($c) + [
            'ownerName' => $c['owner_name'],
            'ownerEmail' => $c['owner_email'],
            'userCount' => (int) $c['user_count'],
            'vehicleCount' => (int) $c['vehicle_count'],
            'lastActiveAt' => iso($c['last_active']),
            'effectivePlan' => effective_plan($c),
            'notes' => json_decode((string) ($c['notes'] ?? '[]'), true) ?: [],
        ];
    }, $rows));
}

function platform_update_company(string $id): void
{
    $u = require_user();
    require_platform_admin($u);
    $c = company_row($id);
    $b = body();

    $plan = isset($b['planId']) ? (string) $b['planId'] : $c['plan_id'];
    if (!isset(PLAN_LIMITS[$plan])) {
        throw new HttpError(422, 'Unknown plan.');
    }
    $status = isset($b['status']) ? (string) $b['status'] : $c['status'];
    if (!in_array($status, ['TRIALING', 'ACTIVE', 'CANCELED'], true)) {
        throw new HttpError(422, 'Unknown status.');
    }
    $date = function ($key, $current) use ($b) {
        if (!array_key_exists($key, $b)) {
            return $current;
        }
        $v = $b[$key];
        if ($v === null || $v === '') {
            return null;
        }
        if (!is_string($v) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $v)) {
            throw new HttpError(422, "Invalid date: $key");
        }
        return $v;
    };
    $suspended = array_key_exists('suspended', $b) ? ($b['suspended'] ? 1 : 0) : (int) $c['suspended'];
    $cancel = array_key_exists('cancelAtPeriodEnd', $b) ? ($b['cancelAtPeriodEnd'] ? 1 : 0) : (int) $c['cancel_at_period_end'];
    $notes = json_decode((string) ($c['notes'] ?? '[]'), true) ?: [];
    if (isset($b['addNote']) && trim((string) $b['addNote']) !== '') {
        array_unshift($notes, ['at' => today_date(), 'by' => $u['full_name'], 'text' => substr(trim((string) $b['addNote']), 0, 1000)]);
    }
    $clearRequest = !empty($b['clearRequest']) || (isset($b['planId']) && $b['planId'] === $c['requested_plan']);

    q(
        'UPDATE fv_companies SET plan_id = ?, status = ?, trial_ends_at = ?, current_period_end = ?, cancel_at_period_end = ?,
            suspended = ?, requested_plan = ?, requested_at = ?, notes = ?, brand_color = ? WHERE id = ?',
        [
            $plan, $status, $date('trialEndsAt', $c['trial_ends_at']), $date('currentPeriodEnd', $c['current_period_end']),
            $cancel, $suspended,
            $clearRequest ? null : $c['requested_plan'], $clearRequest ? null : $c['requested_at'],
            json_encode($notes, JSON_UNESCAPED_UNICODE),
            brand_color_field($b, $c['brand_color']),
            $id,
        ]
    );
    platform_companies();
}

// ============================================================ one-time installer

function setup(): void
{
    $key = (string) (config()['setup_key'] ?? '');
    if ($key === '' || !hash_equals($key, (string) ($_GET['key'] ?? ''))) {
        throw new HttpError(403, 'Setup is switched off. Set setup_key in config.php to run it.');
    }
    $sql = file_get_contents(__DIR__ . '/schema.sql') ?: '';
    $sql = preg_replace('/^--.*$/m', '', $sql);
    foreach (array_filter(array_map('trim', explode(';', $sql))) as $stmt) {
        db()->exec($stmt);
    }
    $tables = q("SHOW TABLES LIKE 'fv\\_%'")->fetchAll(PDO::FETCH_COLUMN);
    json_out([
        'ok' => true,
        'tables' => $tables,
        'next' => 'Tables are ready. Create your company in the app (Start a free trial) with an email listed in '
            . 'platform_admin_emails, then set setup_key back to an empty string in config.php.',
    ]);
}
