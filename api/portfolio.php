<?php
declare(strict_types=1);

/**
 * Dynamic Portfolio API Endpoint
 *
 * Serves portfolio sections (profile, about, project/skills, certificates) from
 * api/data/portfolio.json.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(405, ['ok' => false, 'message' => 'Method not allowed. Please use GET.']);
}

$dataPath = __DIR__ . '/data/portfolio.json';

if (!is_file($dataPath)) {
    respond(500, ['ok' => false, 'message' => 'Portfolio data store is missing.']);
}

$raw = file_get_contents($dataPath);
$portfolio = json_decode($raw ?: '', true);

if (!is_array($portfolio)) {
    respond(500, ['ok' => false, 'message' => 'Portfolio data store is invalid JSON.']);
}

$section = trim((string) ($_GET['section'] ?? ''));

if ($section !== '') {
    if (!array_key_exists($section, $portfolio)) {
        respond(404, ['ok' => false, 'message' => "Unknown section: {$section}"]);
    }

    respond(200, [
        'ok' => true,
        'section' => $section,
        'data' => $portfolio[$section],
        'meta' => buildMeta(),
    ]);
}

respond(200, [
    'ok' => true,
    'data' => $portfolio,
    'meta' => buildMeta(),
]);

/**
 * @return array<string, mixed>
 */
function buildMeta(): array
{
    return [
        'source' => 'php',
        'generatedAt' => gmdate('c'),
    ];
}

/**
 * @param array<string, mixed> $payload
 */
function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}
