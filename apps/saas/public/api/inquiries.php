<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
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
$inquiriesFile = $dataDir . '/inquiries.json';

function getInquiries($filePath) {
    if (file_exists($filePath)) {
        $content = file_get_contents($filePath);
        $arr = json_decode($content, true);
        if (is_array($arr)) {
            return $arr;
        }
    }
    return [];
}

function saveInquiries($filePath, $data) {
    return file_put_contents($filePath, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX) !== false;
}

// GET: Retrieve all inquiries
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $inquiries = getInquiries($inquiriesFile);
    echo json_encode(['success' => true, 'data' => $inquiries]);
    exit();
}

// POST: Add new inquiry (from Contact Page or Home Page)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawInput = file_get_contents('php://input');
    $payload = json_decode($rawInput, true);

    if (!$payload || empty($payload['fullName'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Full name is required.']);
        exit();
    }

    $inquiries = getInquiries($inquiriesFile);

    $newInquiry = [
        'id' => 'inq-' . time() . '-' . rand(100, 999),
        'fullName' => trim($payload['fullName']),
        'phone' => trim($payload['phone'] ?? '+91 98000 00000'),
        'email' => trim($payload['email'] ?? ''),
        'city' => trim($payload['city'] ?? 'Mumbai'),
        'projectType' => trim($payload['projectType'] ?? 'Architecture'),
        'budget' => trim($payload['budget'] ?? 'Consultation Request'),
        'message' => trim($payload['message'] ?? 'Online inquiry'),
        'source' => trim($payload['source'] ?? 'Contact Page'),
        'status' => 'New',
        'submittedAt' => date('d M Y, h:i A')
    ];

    array_unshift($inquiries, $newInquiry);

    if (saveInquiries($inquiriesFile, $inquiries)) {
        echo json_encode(['success' => true, 'inquiry' => $newInquiry]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to save inquiry to server database.']);
    }
    exit();
}

// PUT: Update inquiry status
if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $rawInput = file_get_contents('php://input');
    $payload = json_decode($rawInput, true);

    if (!$payload || empty($payload['id']) || empty($payload['status'])) {
        http_response_code(400);
        echo json_encode(['error' => 'ID and status are required.']);
        exit();
    }

    $inquiries = getInquiries($inquiriesFile);
    $found = false;

    foreach ($inquiries as &$item) {
        if ($item['id'] === $payload['id']) {
            $item['status'] = $payload['status'];
            $found = true;
            break;
        }
    }

    if ($found && saveInquiries($inquiriesFile, $inquiries)) {
        echo json_encode(['success' => true, 'message' => 'Status updated.']);
    } else {
        http_response_code($found ? 500 : 404);
        echo json_encode(['error' => $found ? 'Failed to save update.' : 'Inquiry not found.']);
    }
    exit();
}

// DELETE: Delete inquiry
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $id = $_GET['id'] ?? '';
    if (!$id) {
        $rawInput = file_get_contents('php://input');
        $payload = json_decode($rawInput, true);
        $id = $payload['id'] ?? '';
    }

    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'ID is required.']);
        exit();
    }

    $inquiries = getInquiries($inquiriesFile);
    $filtered = array_values(array_filter($inquiries, function($item) use ($id) {
        return $item['id'] !== $id;
    }));

    if (saveInquiries($inquiriesFile, $filtered)) {
        echo json_encode(['success' => true, 'message' => 'Inquiry deleted.']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete inquiry.']);
    }
    exit();
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed.']);
