<?php
// Fichier de test pour vérifier que l'API fonctionne
header('Access-Control-Allow-Origin: http://localhost:8080');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

try {
    // Tester la connexion à la base de données
    $pdo = getDBConnection();
    
    // Tester une requête simple
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
    $result = $stmt->fetch();
    
    echo json_encode([
        'success' => true,
        'message' => 'API fonctionnelle',
        'data' => [
            'database_connected' => true,
            'users_count' => $result['count'],
            'php_version' => phpversion(),
            'server_time' => date('Y-m-d H:i:s')
        ]
    ], JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erreur: ' . $e->getMessage(),
        'data' => [
            'database_connected' => false,
            'php_version' => phpversion(),
            'error' => $e->getMessage()
        ]
    ], JSON_UNESCAPED_UNICODE);
}
?>

