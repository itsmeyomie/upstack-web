<?php
// Shared helpers for the FleetView API: config, database, JSON in/out, sessions and permissions.
// Written for PHP 7.4+ so it runs on any current shared hosting.

declare(strict_types=1);

final class HttpError extends Exception
{
    /** @var int */
    public $status;

    public function __construct(int $status, string $message)
    {
        parent::__construct($message);
        $this->status = $status;
    }
}

function config(): array
{
    static $cfg = null;
    if ($cfg === null) {
        $file = __DIR__ . '/../config.php';
        if (!is_file($file)) {
            throw new HttpError(500, 'The server is not configured yet (config.php is missing).');
        }
        $cfg = require $file;
    }
    return $cfg;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = config()['db'];
        $pdo = new PDO(
            'mysql:host=' . $c['host'] . ';dbname=' . $c['name'] . ';charset=utf8mb4',
            $c['user'],
            $c['pass'],
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
        $pdo->exec("SET time_zone = '+03:00'");
        ensure_schema($pdo);
    }
    return $pdo;
}

/** First run on an empty database: create the tables from schema.sql. */
/** Ids of deleted records, so other open apps can drop them too (GET /changes). */
const FV_DELETIONS_SQL = 'CREATE TABLE IF NOT EXISTS fv_deletions (
  company_id VARCHAR(40) NOT NULL,
  collection VARCHAR(40) NOT NULL,
  id         VARCHAR(80) NOT NULL,
  deleted_at DATETIME    NOT NULL,
  PRIMARY KEY (company_id, collection, id),
  KEY ix_deletions_time (company_id, deleted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4';

function ensure_schema(PDO $pdo): void
{
    if ($pdo->query("SHOW TABLES LIKE 'fv\\_users'")->fetchColumn()) {
        // Columns added after the first release.
        if (!$pdo->query("SHOW COLUMNS FROM fv_companies LIKE 'brand\\_color'")->fetchColumn()) {
            $pdo->exec('ALTER TABLE fv_companies ADD COLUMN brand_color VARCHAR(7) NULL AFTER requested_at');
        }
        if (!$pdo->query("SHOW COLUMNS FROM fv_companies LIKE 'locale'")->fetchColumn()) {
            $pdo->exec('ALTER TABLE fv_companies ADD COLUMN locale TEXT NULL AFTER brand_color');
        }
        if (!$pdo->query("SHOW TABLES LIKE 'fv\\_deletions'")->fetchColumn()) {
            $pdo->exec(FV_DELETIONS_SQL);
            $pdo->exec('ALTER TABLE fv_records ADD KEY ix_records_updated (company_id, updated_at)');
        }
        return;
    }
    $sql = file_get_contents(__DIR__ . '/../schema.sql') ?: '';
    $sql = preg_replace('/^--.*$/m', '', $sql);
    foreach (array_filter(array_map('trim', explode(';', $sql))) as $stmt) {
        $pdo->exec($stmt);
    }
}

function q(string $sql, array $params = []): PDOStatement
{
    $st = db()->prepare($sql);
    $st->execute($params);
    return $st;
}

function now(): string
{
    return (new DateTime('now', new DateTimeZone('Africa/Nairobi')))->format('Y-m-d H:i:s');
}

function today_date(): string
{
    return (new DateTime('now', new DateTimeZone('Africa/Nairobi')))->format('Y-m-d');
}

function iso(?string $mysqlDateTime): ?string
{
    if (!$mysqlDateTime) {
        return null;
    }
    $d = new DateTime($mysqlDateTime, new DateTimeZone('Africa/Nairobi'));
    return $d->format('c');
}

function new_id(string $prefix): string
{
    return $prefix . '-' . bin2hex(random_bytes(8));
}

/** The JSON request body as an array (empty array if none). */
function body(): array
{
    static $data = null;
    if ($data === null) {
        $raw = file_get_contents('php://input') ?: '';
        if (strlen($raw) > 512 * 1024) {
            throw new HttpError(413, 'Request is too large.');
        }
        $data = $raw === '' ? [] : json_decode($raw, true);
        if (!is_array($data)) {
            throw new HttpError(400, 'Request body must be JSON.');
        }
    }
    return $data;
}

function str_field(array $src, string $key, int $max = 190, bool $required = true): string
{
    $v = isset($src[$key]) && is_scalar($src[$key]) ? trim((string) $src[$key]) : '';
    if ($required && $v === '') {
        throw new HttpError(422, "Missing field: $key");
    }
    if ((function_exists('mb_strlen') ? mb_strlen($v) : strlen($v)) > $max) {
        throw new HttpError(422, "Field is too long: $key");
    }
    return $v;
}

function valid_email(string $email): string
{
    $email = strtolower(trim($email));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new HttpError(422, 'Enter a valid email address.');
    }
    return $email;
}

function valid_password(string $pw): string
{
    if (strlen($pw) < 8) {
        throw new HttpError(422, 'Password must be at least 8 characters.');
    }
    if (strlen($pw) > 200) {
        throw new HttpError(422, 'Password is too long.');
    }
    return $pw;
}

function json_out($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

function client_ip(): string
{
    return substr((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'), 0, 64);
}

// ---------------------------------------------------------------- CORS

function handle_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && in_array($origin, config()['allowed_origins'] ?? [], true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Auth-Token');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Access-Control-Max-Age: 600');
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

// ---------------------------------------------------------------- sessions

function bearer_token(): ?string
{
    $h = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if ($h === '' && function_exists('apache_request_headers')) {
        $all = apache_request_headers();
        $h = $all['Authorization'] ?? $all['authorization'] ?? '';
    }
    if (preg_match('/^Bearer\s+([a-f0-9]{64})$/i', trim($h), $m)) {
        return strtolower($m[1]);
    }
    $alt = $_SERVER['HTTP_X_AUTH_TOKEN'] ?? '';
    return preg_match('/^[a-f0-9]{64}$/i', $alt) ? strtolower($alt) : null;
}

function create_session(string $userId): string
{
    $token = bin2hex(random_bytes(32));
    $days = (int) (config()['session_days'] ?? 30);
    q(
        'INSERT INTO fv_sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? DAY), NOW())',
        [hash('sha256', $token), $userId, $days]
    );
    q('UPDATE fv_users SET last_login_at = NOW() WHERE id = ?', [$userId]);
    // Tidy up expired sessions now and then.
    if (random_int(1, 50) === 1) {
        q('DELETE FROM fv_sessions WHERE expires_at < NOW()');
    }
    return $token;
}

/** The signed-in user row, or null. */
function current_user(): ?array
{
    static $user = false;
    if ($user === false) {
        $user = null;
        $token = bearer_token();
        if ($token) {
            $row = q(
                'SELECT u.* FROM fv_sessions s JOIN fv_users u ON u.id = s.user_id
                 WHERE s.token_hash = ? AND s.expires_at > NOW()',
                [hash('sha256', $token)]
            )->fetch();
            if ($row && (int) $row['active'] === 1) {
                $user = $row;
            }
        }
    }
    return $user;
}

function require_user(): array
{
    $u = current_user();
    if (!$u) {
        throw new HttpError(401, 'Please sign in again.');
    }
    return $u;
}

function require_role(array $user, array $roles): void
{
    if (!in_array($user['role'], $roles, true)) {
        throw new HttpError(403, 'Your role is not allowed to do this.');
    }
}

function is_platform_admin(array $user): bool
{
    if ((int) $user['platform_admin'] === 1) {
        return true;
    }
    $emails = array_map('strtolower', config()['platform_admin_emails'] ?? []);
    return in_array(strtolower($user['email']), $emails, true);
}

function require_platform_admin(array $user): void
{
    if (!is_platform_admin($user)) {
        throw new HttpError(403, 'Only the platform admin can do this.');
    }
}

// ---------------------------------------------------------------- shapes sent to the app

function user_json(array $u): array
{
    return [
        'id' => $u['id'],
        'fullName' => $u['full_name'],
        'email' => $u['email'],
        'phone' => $u['phone'] ?: null,
        'role' => $u['role'],
        'department' => $u['department'] ?: null,
        'active' => (int) $u['active'] === 1,
        'lastLoginAt' => iso($u['last_login_at']),
        'platformAdmin' => is_platform_admin($u),
        'createdAt' => iso($u['created_at']),
        'updatedAt' => iso($u['updated_at']),
        'createdBy' => $u['created_by'],
    ];
}

function company_row(string $companyId): array
{
    $c = q('SELECT * FROM fv_companies WHERE id = ?', [$companyId])->fetch();
    if (!$c) {
        throw new HttpError(404, 'Company not found.');
    }
    return $c;
}

function company_json(array $c): array
{
    return [
        'organization' => [
            'id' => $c['id'],
            'name' => $c['name'],
            'brandColor' => $c['brand_color'] ?? null,
            'locale' => locale_out($c['locale'] ?? null),
            'createdAt' => iso($c['created_at']),
        ],
        'subscription' => [
            'organizationId' => $c['id'],
            'planId' => $c['plan_id'],
            'status' => $c['status'],
            'trialEndsAt' => $c['trial_ends_at'],
            'currentPeriodEnd' => $c['current_period_end'],
            'cancelAtPeriodEnd' => (int) $c['cancel_at_period_end'] === 1,
        ],
        'suspended' => (int) $c['suspended'] === 1,
        'requestedPlan' => $c['requested_plan'],
        'requestedAt' => iso($c['requested_at']),
    ];
}

// ---------------------------------------------------------------- plans (keep in step with organization.model.ts)

const PLAN_LIMITS = [
    'STARTER' => ['vehicles' => 5, 'users' => 3],
    'GROWTH' => ['vehicles' => 25, 'users' => 15],
    'BUSINESS' => ['vehicles' => 100, 'users' => PHP_INT_MAX],
];

/** The plan actually in force today: an expired trial or a lapsed cancellation falls back to Starter. */
function effective_plan(array $c): string
{
    $today = today_date();
    $lapsed = ($c['status'] === 'TRIALING' && $c['trial_ends_at'] && $c['trial_ends_at'] < $today)
        || ((int) $c['cancel_at_period_end'] === 1 && $c['current_period_end'] && $c['current_period_end'] < $today)
        || $c['status'] === 'CANCELED'
        || ($c['status'] === 'ACTIVE' && $c['current_period_end'] && $c['current_period_end'] < $today);
    $plan = $lapsed ? 'STARTER' : $c['plan_id'];
    return isset(PLAN_LIMITS[$plan]) ? $plan : 'STARTER';
}

// ---------------------------------------------------------------- record permissions (mirror of permissions.ts)

const SA = 'SUPER_ADMIN';
const FM = 'FLEET_MANAGER';
const ME = 'MECHANIC';
const FI = 'FINANCE';
const DR = 'DRIVER';
const MG = 'MANAGEMENT';
const VW = 'VIEWER';
const ROLES = [SA, FM, ME, FI, DR, MG, VW];

/**
 * Who may create / update records in each collection. Management and Viewer are read-only.
 * Vehicles can be *updated* by every role that logs work against them, because logging fuel,
 * mileage, service, repairs or costs refreshes the vehicle's odometer and cost totals.
 */
function collection_rules(): array
{
    return [
        'vehicles' => ['create' => [SA, FM], 'update' => [SA, FM, ME, FI, DR]],
        'mileageRecords' => ['create' => [SA, FM, DR], 'update' => [SA, FM, DR]],
        'trips' => ['create' => [SA, FM, DR], 'update' => [SA, FM, DR]],
        'fuelTransactions' => ['create' => [SA, FM, DR], 'update' => [SA, FM, DR]],
        'serviceRecords' => ['create' => [SA, FM, ME], 'update' => [SA, FM, ME]],
        'repairs' => ['create' => [SA, FM, ME], 'update' => [SA, FM, ME]],
        'tyres' => ['create' => [SA, FM, ME], 'update' => [SA, FM, ME]],
        'tyreCatalog' => ['create' => [SA, FM, ME], 'update' => [SA, FM, ME]],
        'insurancePolicies' => ['create' => [SA, FM, FI], 'update' => [SA, FM, FI]],
        'insuranceClaims' => ['create' => [SA, FM, FI], 'update' => [SA, FM, FI]],
        'speedGovernors' => ['create' => [SA, FM, FI], 'update' => [SA, FM, FI]],
        'expenses' => ['create' => [SA, FM, FI], 'update' => [SA, FM, FI]],
        'documents' => ['create' => [SA, FM, FI, ME], 'update' => [SA, FM, FI, ME]],
        'mechanics' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'garages' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'drivers' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'departments' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'trainingCourses' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'trainingRecords' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'approvals' => ['create' => [SA, FM, ME, FI, DR], 'update' => [SA, FM, FI]],
        // Company settings such as the approval rules (one record per setting).
        'settings' => ['create' => [SA, FM], 'update' => [SA, FM]],
        // Outgoing webhooks; the server writes the delivery log itself.
        'webhooks' => ['create' => [SA, FM], 'update' => [SA, FM]],
        'webhookDeliveries' => ['create' => [], 'update' => []],
        // Notifications are created by the app for other users; each user can only mark their own as read.
        'notifications' => ['create' => [SA, FM, ME, FI, DR, MG, VW], 'update' => [SA, FM, ME, FI, DR, MG, VW]],
    ];
}

/**
 * Who may delete records of a collection: whoever may add them, except drivers
 * (drivers can correct their entries but not remove them). Approvals: managers only.
 * Keep in step with PermissionService.canDelete() in the app.
 */
function delete_roles(string $collection): array
{
    if ($collection === 'approvals') {
        return [SA, FM];
    }
    return array_values(array_diff(collection_rules()[$collection]['create'] ?? [], [DR]));
}

// ---------------------------------------------------------------- locale (keep in step with locale.model.ts)

const LOCALE_DEFAULTS = [
    'currency' => 'KES',
    'distanceUnit' => 'km',
    'volumeUnit' => 'L',
    'dateFormat' => 'DD/MM/YYYY',
    'timeZone' => 'Africa/Nairobi',
];

/** The stored locale merged over the defaults. */
function locale_out(?string $json): array
{
    $saved = $json ? json_decode($json, true) : null;
    return array_merge(LOCALE_DEFAULTS, is_array($saved) ? array_intersect_key($saved, LOCALE_DEFAULTS) : []);
}

/**
 * The locale in the request ($b['locale']), checked and merged over the current one,
 * as JSON to store. Returns the current value when the request has none.
 */
function locale_field(array $b, ?string $current): ?string
{
    if (!isset($b['locale']) || !is_array($b['locale'])) {
        return $current;
    }
    $l = array_merge(locale_out($current), array_intersect_key($b['locale'], LOCALE_DEFAULTS));
    if (!is_string($l['currency']) || !preg_match('/^[A-Z]{3}$/', $l['currency'])) {
        throw new HttpError(422, 'Currency must be a 3-letter code such as KES or USD.');
    }
    if (!in_array($l['distanceUnit'], ['km', 'mi'], true)) {
        throw new HttpError(422, 'Distance must be km or mi.');
    }
    if (!in_array($l['volumeUnit'], ['L', 'galUS', 'galUK'], true)) {
        throw new HttpError(422, 'Fuel unit must be L, galUS or galUK.');
    }
    if (!in_array($l['dateFormat'], ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD', 'D MMM YYYY'], true)) {
        throw new HttpError(422, 'Unknown date format.');
    }
    // Browsers sometimes use older zone names (Asia/Calcutta); PHP accepts those too.
    try {
        if (!is_string($l['timeZone']) || strlen($l['timeZone']) > 64) {
            throw new Exception();
        }
        new DateTimeZone($l['timeZone']);
    } catch (Exception $e) {
        throw new HttpError(422, 'Unknown time zone.');
    }
    return json_encode($l);
}

/** A colour like #7b1e2e from the request, or null to go back to the default. */
function brand_color_field(array $b, ?string $current): ?string
{
    if (!array_key_exists('brandColor', $b)) {
        return $current;
    }
    $v = $b['brandColor'];
    if ($v === null || $v === '') {
        return null;
    }
    if (!is_string($v) || !preg_match('/^#[0-9a-fA-F]{6}$/', $v)) {
        throw new HttpError(422, 'Colour must look like #1d4ed8.');
    }
    return strtolower($v);
}
