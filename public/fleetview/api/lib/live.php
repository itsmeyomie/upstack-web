<?php
// Everything that makes FleetView act as one system across users:
//   - the change feed (GET /changes) that every open app polls, so a save on one
//     screen shows on everyone else's within seconds;
//   - approval rules (who may ask, who may decide, server-side status checks);
//   - in-app notifications for approvers and requesters;
//   - outgoing webhooks, signed and sent by the server the moment something happens.

declare(strict_types=1);

const APPROVER_ROLES = [SA, FM];

/** Collections kept for managers only (they hold webhook secrets and delivery logs). */
const MANAGER_ONLY = ['webhooks', 'webhookDeliveries'];

/** May this user receive this record (GET /data and GET /changes)? */
function can_see(string $collection, array $doc, array $u): bool
{
    if ($collection === 'notifications') {
        return ($doc['userId'] ?? null) === $u['id'];
    }
    if (in_array($collection, MANAGER_ONLY, true)) {
        return in_array($u['role'], [SA, FM], true);
    }
    return true;
}

function db_now(): string
{
    return (string) q('SELECT NOW()')->fetchColumn();
}

// ============================================================ change feed

/**
 * GET /changes?since=<cursor> — records saved and ids deleted since the cursor the
 * previous call returned. The cursor is the database clock; rows saved in the same
 * second come back twice at most, and the app merges them by id.
 */
function load_changes(): void
{
    $u = require_user();
    $since = (string) ($_GET['since'] ?? '');
    if (!preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/', $since)) {
        json_out(['cursor' => db_now(), 'records' => (object) [], 'deleted' => (object) []]);
        return;
    }
    $cursor = db_now();
    $records = [];
    $rows = q(
        'SELECT collection, data FROM fv_records WHERE company_id = ? AND updated_at >= ? ORDER BY updated_at',
        [$u['company_id'], $since]
    );
    $known = collection_rules();
    while ($r = $rows->fetch()) {
        $doc = json_decode($r['data'], true);
        if (is_array($doc) && isset($known[$r['collection']]) && can_see($r['collection'], $doc, $u)) {
            $records[$r['collection']][] = $doc;
        }
    }
    $deleted = [];
    $rows = q('SELECT collection, id FROM fv_deletions WHERE company_id = ? AND deleted_at >= ?', [$u['company_id'], $since]);
    while ($r = $rows->fetch()) {
        $deleted[$r['collection']][] = $r['id'];
    }
    // Users (roles, names) change rarely but approvers and assignments depend on them.
    $users = q('SELECT * FROM fv_users WHERE company_id = ? AND updated_at >= ?', [$u['company_id'], $since])->fetchAll();
    json_out([
        'cursor' => $cursor,
        'records' => (object) $records,
        'deleted' => (object) $deleted,
        'users' => array_map('user_json', $users),
    ]);
}

function record_deletion(string $companyId, string $collection, string $id): void
{
    q('REPLACE INTO fv_deletions (company_id, collection, id, deleted_at) VALUES (?, ?, ?, NOW())', [$companyId, $collection, $id]);
    // Tombstones only need to outlive the slowest poller; keep a week.
    if (random_int(1, 50) === 1) {
        q('DELETE FROM fv_deletions WHERE deleted_at < NOW() - INTERVAL 7 DAY');
    }
}

// ============================================================ approvals

/**
 * Server-side checks on an approval request before it is saved. Anyone may ask; only a
 * Super Admin or Fleet Manager decides, a decision is final, and the server (not the
 * browser) records who asked, who decided and when.
 * Returns the webhook event to send, if any.
 */
function guard_approval(array &$doc, ?array $old, array $u): ?string
{
    if ($old === null) {
        $doc['status'] = 'PENDING';
        $doc['requestedById'] = $u['id'];
        $doc['requestedByName'] = $u['full_name'];
        $doc['requestedAt'] = $doc['requestedAt'] ?? gmdate('c');
        unset($doc['decidedById'], $doc['decidedByName'], $doc['decidedAt'], $doc['decisionNote'], $doc['recordId']);
        if (!is_numeric($doc['amount'] ?? null) || (float) $doc['amount'] < 0) {
            throw new HttpError(422, 'Enter the amount to approve.');
        }
        return 'approval.requested';
    }

    // The request itself can't be rewritten once made.
    foreach (['requestedById', 'requestedByName', 'requestedAt', 'type', 'amount', 'payload', 'recordCollection', 'vehicleId'] as $k) {
        if (array_key_exists($k, $old)) {
            $doc[$k] = $old[$k];
        } else {
            unset($doc[$k]);
        }
    }
    $before = $old['status'] ?? 'PENDING';
    $after = $doc['status'] ?? $before;
    if ($before !== 'PENDING') {
        // Decided: only the link to the record the approval created may be filled in.
        $recordId = $doc['recordId'] ?? null;
        $doc = $old;
        if (is_string($recordId) && empty($old['recordId'])) {
            $doc['recordId'] = $recordId;
        }
        return null;
    }
    if ($after === 'PENDING') {
        return null;
    }
    if (!in_array($after, ['APPROVED', 'REJECTED'], true)) {
        throw new HttpError(422, 'Unknown approval status.');
    }
    if (!in_array($u['role'], APPROVER_ROLES, true)) {
        throw new HttpError(403, 'Only a Super Admin or Fleet Manager can approve or reject requests.');
    }
    $doc['decidedById'] = $u['id'];
    $doc['decidedByName'] = $u['full_name'];
    $doc['decidedAt'] = gmdate('c');
    return $after === 'APPROVED' ? 'approval.approved' : 'approval.rejected';
}

/** In-app notifications that go with an approval event. */
function notify_approval(string $event, array $a, array $u): void
{
    $what = trim(($a['title'] ?? 'Request') . (isset($a['vehicleRegistration']) ? ' · ' . $a['vehicleRegistration'] : ''));
    if ($event === 'approval.requested') {
        $approvers = q(
            "SELECT id FROM fv_users WHERE company_id = ? AND active = 1 AND role IN ('SUPER_ADMIN', 'FLEET_MANAGER') AND id <> ?",
            [$u['company_id'], $u['id']]
        )->fetchAll();
        foreach ($approvers as $row) {
            add_notification($u['company_id'], $row['id'], 'Approval needed', $u['full_name'] . ' asks for approval: ' . $what, 'HIGH', $a);
        }
        return;
    }
    $requester = $a['requestedById'] ?? null;
    if (is_string($requester) && $requester !== $u['id']) {
        $verb = $event === 'approval.approved' ? 'approved' : 'rejected';
        $note = !empty($a['decisionNote']) ? ' — "' . $a['decisionNote'] . '"' : '';
        add_notification($u['company_id'], $requester, 'Request ' . $verb, $u['full_name'] . ' ' . $verb . ': ' . $what . $note, 'MEDIUM', $a);
    }
}

function add_notification(string $companyId, string $userId, string $title, string $message, string $priority, array $approval): void
{
    $id = new_id('ntf');
    $now = gmdate('c');
    $doc = [
        'id' => $id,
        'userId' => $userId,
        'title' => $title,
        'message' => mb_substr($message, 0, 400),
        'type' => 'APPROVAL',
        'priority' => $priority,
        'vehicleId' => $approval['vehicleId'] ?? null,
        'approvalId' => $approval['id'] ?? null,
        'date' => substr($now, 0, 10),
        'read' => false,
        'createdAt' => $now,
    ];
    q(
        "INSERT INTO fv_records (company_id, collection, id, data, created_at, updated_at, updated_by) VALUES (?, 'notifications', ?, ?, NOW(), NOW(), 'system')",
        [$companyId, $id, json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]
    );
}

// ============================================================ webhooks

const WEBHOOK_EVENTS = [
    'approval.requested', 'approval.approved', 'approval.rejected',
    'record.created', 'record.updated', 'record.deleted',
];

/** Checks a webhook endpoint before it is saved: public http(s) address, known events. */
function guard_webhook(array &$doc): void
{
    $url = trim((string) ($doc['url'] ?? ''));
    $parts = parse_url($url);
    if (!$parts || !in_array(strtolower($parts['scheme'] ?? ''), ['http', 'https'], true) || empty($parts['host'])) {
        throw new HttpError(422, 'Enter a full web address starting with https://');
    }
    if (!public_host((string) $parts['host'])) {
        throw new HttpError(422, 'Webhooks can only go to public internet addresses.');
    }
    $doc['url'] = mb_substr($url, 0, 500);
    $events = array_values(array_intersect((array) ($doc['events'] ?? []), WEBHOOK_EVENTS));
    if (!$events) {
        throw new HttpError(422, 'Pick at least one event.');
    }
    $doc['events'] = $events;
    $doc['active'] = (bool) ($doc['active'] ?? true);
    $doc['secret'] = mb_substr(trim((string) ($doc['secret'] ?? '')), 0, 200);
}

/** True when every address the host resolves to is on the public internet. */
function public_host(string $host): bool
{
    $ips = filter_var($host, FILTER_VALIDATE_IP) ? [$host] : (gethostbynamel($host) ?: []);
    if (!$ips) {
        return false;
    }
    foreach ($ips as $ip) {
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) {
            return false;
        }
    }
    return true;
}

/**
 * Queues an event for every active endpoint of the company that wants it. Sending happens
 * after the reply has gone back to the app, so saving never waits on a slow receiver.
 */
function queue_webhook(string $companyId, string $event, array $data, ?string $onlyEndpointId = null): void
{
    static $queue = null;
    $rows = q("SELECT data FROM fv_records WHERE company_id = ? AND collection = 'webhooks'", [$companyId])->fetchAll();
    $targets = [];
    foreach ($rows as $r) {
        $hook = json_decode($r['data'], true);
        if (!is_array($hook)) {
            continue;
        }
        if ($onlyEndpointId !== null ? $hook['id'] === $onlyEndpointId : (!empty($hook['active']) && in_array($event, $hook['events'] ?? [], true))) {
            $targets[] = $hook;
        }
    }
    if (!$targets) {
        return;
    }
    if ($queue === null) {
        $queue = [];
        register_shutdown_function(function () use (&$queue): void {
            if (function_exists('fastcgi_finish_request')) {
                fastcgi_finish_request();
            }
            foreach ($queue as $job) {
                deliver_webhook(...$job);
            }
        });
    }
    foreach ($targets as $hook) {
        $queue[] = [$companyId, $hook, $event, $data];
    }
}

function deliver_webhook(string $companyId, array $hook, string $event, array $data): void
{
    $id = new_id('dlv');
    $body = json_encode(['id' => $id, 'event' => $event, 'createdAt' => gmdate('c'), 'data' => $data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $headers = ['Content-Type: application/json', 'User-Agent: FleetView-Webhooks/1.0', "X-FleetView-Event: $event", "X-FleetView-Delivery: $id"];
    if (!empty($hook['secret'])) {
        $headers[] = 'X-FleetView-Signature: sha256=' . hash_hmac('sha256', (string) $body, (string) $hook['secret']);
    }
    $ok = false;
    $started = microtime(true);
    if (!public_host((string) parse_url((string) $hook['url'], PHP_URL_HOST))) {
        $detail = 'Not sent: address is not public';
    } elseif (function_exists('curl_init')) {
        $ch = curl_init((string) $hook['url']);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_CONNECTTIMEOUT => 4,
            CURLOPT_TIMEOUT => 8,
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_PROTOCOLS => CURLPROTO_HTTP | CURLPROTO_HTTPS,
        ]);
        curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $err = curl_error($ch);
        curl_close($ch);
        $ok = $status >= 200 && $status < 300;
        $detail = $status ? "HTTP $status" : ('Not delivered: ' . ($err ?: 'no response'));
    } else {
        $detail = 'Not sent: the server has no cURL';
    }
    $log = [
        'id' => $id,
        'endpointId' => $hook['id'],
        'url' => $hook['url'],
        'event' => $event,
        'at' => gmdate('c'),
        'ok' => $ok,
        'detail' => $detail,
        'ms' => (int) round((microtime(true) - $started) * 1000),
    ];
    try {
        q(
            "INSERT INTO fv_records (company_id, collection, id, data, created_at, updated_at, updated_by) VALUES (?, 'webhookDeliveries', ?, ?, NOW(), NOW(), 'system')",
            [$companyId, $id, json_encode($log, JSON_UNESCAPED_SLASHES)]
        );
        // Keep the latest 50 per company.
        $old = q(
            "SELECT id FROM fv_records WHERE company_id = ? AND collection = 'webhookDeliveries' ORDER BY created_at DESC LIMIT 1000 OFFSET 50",
            [$companyId]
        )->fetchAll(PDO::FETCH_COLUMN);
        foreach ($old as $oldId) {
            q("DELETE FROM fv_records WHERE company_id = ? AND collection = 'webhookDeliveries' AND id = ?", [$companyId, $oldId]);
            record_deletion($companyId, 'webhookDeliveries', (string) $oldId);
        }
    } catch (Throwable $e) {
        error_log('[fleetview] webhook log: ' . $e->getMessage());
    }
}

/** POST /webhooks/{id}/test — sends a "ping" to one endpoint. */
function test_webhook(string $id): void
{
    $u = require_user();
    require_role($u, [SA, FM]);
    $found = q("SELECT 1 FROM fv_records WHERE company_id = ? AND collection = 'webhooks' AND id = ?", [$u['company_id'], $id])->fetch();
    if (!$found) {
        throw new HttpError(404, 'That webhook no longer exists.');
    }
    queue_webhook($u['company_id'], 'ping', ['message' => 'FleetView webhook test'], $id);
    json_out(['queued' => true]);
}

/** Record events for webhooks: a small summary, not the whole company. */
function record_event_data(string $collection, array $doc): array
{
    return ['collection' => $collection, 'record' => $doc];
}
