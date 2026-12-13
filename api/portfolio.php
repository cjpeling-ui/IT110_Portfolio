<?php
declare(strict_types=1);

/**
 * Dynamic Portfolio API Endpoint
 *
 * Serves portfolio sections (profile, about, skills, projects) from
 * api/data/portfolio.json and supports dynamic filtering of projects
 * by tag (?tag=...) or search query (?q=...).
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

$allProjects = is_array($portfolio['projects'] ?? null) ? $portfolio['projects'] : [];
$availableTags = collectUniqueTags($allProjects);

$tagFilter = trim((string) ($_GET['tag'] ?? ''));
$searchQuery = trim((string) ($_GET['q'] ?? ''));
$section = trim((string) ($_GET['section'] ?? ''));

$filteredProjects = filterProjects($allProjects, $tagFilter, $searchQuery);
$portfolio['projects'] = $filteredProjects;

if ($section !== '') {
    if (!array_key_exists($section, $portfolio)) {
        respond(404, ['ok' => false, 'message' => "Unknown section: {$section}"]);
    }

    respond(200, [
        'ok' => true,
        'section' => $section,
        'data' => $portfolio[$section],
        'meta' => buildMeta($availableTags, count($filteredProjects)),
    ]);
}

respond(200, [
    'ok' => true,
    'data' => $portfolio,
    'meta' => buildMeta($availableTags, count($filteredProjects)),
]);

/**
 * Collect sorted unique technology tags from all projects.
 *
 * @param array<int, array<string, mixed>> $projects
 * @return array<int, string>
 */
function collectUniqueTags(array $projects): array
{
    $tags = [];
    foreach ($projects as $project) {
        if (!is_array($project['tags'] ?? null)) {
            continue;
        }
        foreach ($project['tags'] as $tag) {
            if (is_string($tag) && $tag !== '') {
                $tags[$tag] = true;
            }
        }
    }

    $unique = array_keys($tags);
    sort($unique, SORT_NATURAL | SORT_FLAG_CASE);
    return $unique;
}

/**
 * Filter projects by tag and/or search keyword.
 *
 * @param array<int, array<string, mixed>> $projects
 * @return array<int, array<string, mixed>>
 */
function filterProjects(array $projects, string $tag, string $query): array
{
    $needle = mb_strtolower($query);
    $tagNeedle = mb_strtolower($tag);

    return array_values(array_filter($projects, static function ($project) use ($tagNeedle, $needle): bool {
        if (!is_array($project)) {
            return false;
        }

        if ($tagNeedle !== '' && $tagNeedle !== 'all') {
            $projectTags = array_map(
                static fn ($t): string => mb_strtolower((string) $t),
                is_array($project['tags'] ?? null) ? $project['tags'] : []
            );
            if (!in_array($tagNeedle, $projectTags, true)) {
                return false;
            }
        }

        if ($needle !== '') {
            $haystack = mb_strtolower(
                (string) ($project['title'] ?? '') . ' ' .
                (string) ($project['description'] ?? '') . ' ' .
                implode(' ', is_array($project['tags'] ?? null) ? $project['tags'] : [])
            );
            if (!str_contains($haystack, $needle)) {
                return false;
            }
        }

        return true;
    }));
}

/**
 * Build metadata payload for frontend state and debugging.
 *
 * @param array<int, string> $availableTags
 * @return array<string, mixed>
 */
function buildMeta(array $availableTags, int $projectCount): array
{
    return [
        'source' => 'php',
        'generatedAt' => gmdate('c'),
        'availableTags' => $availableTags,
        'projectCount' => $projectCount,
    ];
}

/**
 * Send a JSON response and terminate execution.
 *
 * @param array<string, mixed> $payload
 */
function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}
