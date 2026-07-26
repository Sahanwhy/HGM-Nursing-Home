<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$imagesDir = __DIR__ . '/../images';

if (!is_dir($imagesDir)) {
    echo json_encode(['error' => 'Images directory not found']);
    exit;
}

$folders = [];
$items = scandir($imagesDir);

foreach ($items as $item) {
    if ($item === '.' || $item === '..') {
        continue;
    }
    
    $fullPath = $imagesDir . '/' . $item;
    if (is_dir($fullPath)) {
        $files = scandir($fullPath);
        $imageFiles = [];
        
        foreach ($files as $file) {
            if ($file === '.' || $file === '..') {
                continue;
            }
            $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif'])) {
                $imageFiles[] = $file;
            }
        }
        
        if (!empty($imageFiles)) {
            $folders[] = [
                'folder' => $item,
                'path' => 'images/' . rawurlencode($item),
                'rawFolder' => $item,
                'images' => $imageFiles
            ];
        }
    }
}

echo json_encode([
    'success' => true,
    'folders' => $folders
], JSON_UNESCAPED_SLASHES);
