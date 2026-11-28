<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$dataDir = __DIR__ . '/data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0755, true);
}
$dataFile = $dataDir . '/cms_data.json';

// GET: Retrieve published CMS data
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (file_exists($dataFile)) {
        $content = file_get_contents($dataFile);
        echo $content;
    } else {
        echo json_encode([
            'status' => 'empty',
            'message' => 'No published CMS data on server yet.'
        ]);
    }
    exit();
}

// POST: Save and publish CMS data
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawInput = file_get_contents('php://input');
    if (empty($rawInput)) {
        http_response_code(400);
        echo json_encode(['error' => 'No payload provided.']);
        exit();
    }

    $decoded = json_decode($rawInput, true);
    if ($decoded === null) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON payload.']);
        exit();
    }

    $decoded['lastPublishedAt'] = date('Y-m-d H:i:s');

    $saveSuccess = file_put_contents($dataFile, json_encode($decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);

    if ($saveSuccess !== false) {
        echo json_encode([
            'success' => true,
            'message' => 'Website CMS saved and published online successfully.',
            'publishedAt' => $decoded['lastPublishedAt']
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to write CMS data to disk.']);
    }
    exit();
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed.']);
