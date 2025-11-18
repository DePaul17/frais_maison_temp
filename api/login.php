<?php
// Activer l'affichage des erreurs pour le débogage (à désactiver en production)
error_reporting(E_ALL);
ini_set('display_errors', '0'); // Ne pas afficher les erreurs directement, les envoyer en JSON

require_once 'config.php';

// Vérifier que la méthode est POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Méthode non autorisée', null, 405);
}

// Récupérer les données JSON
$input = json_decode(file_get_contents('php://input'), true);

// Valider les données
if (!isset($input['email']) || !isset($input['password'])) {
    sendResponse(false, 'Email et mot de passe requis', null, 400);
}

$email = trim($input['email']);
$password = $input['password'];

// Validation basique
if (empty($email) || empty($password)) {
    sendResponse(false, 'Email et mot de passe requis', null, 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(false, 'Email invalide', null, 400);
}

try {
    $pdo = getDBConnection();
    
    // Récupérer l'utilisateur
    $stmt = $pdo->prepare("SELECT id, firstname, lastname, email, password FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        sendResponse(false, 'Email ou mot de passe incorrect', null, 401);
    }
    
    // Vérifier le mot de passe
    if (!password_verify($password, $user['password'])) {
        sendResponse(false, 'Email ou mot de passe incorrect', null, 401);
    }
    
    // Retirer le mot de passe de la réponse
    unset($user['password']);
    
    // Convertir l'ID en string pour correspondre au type TypeScript
    $user['id'] = (string)$user['id'];
    
    sendResponse(true, 'Connexion réussie', $user, 200);
    
} catch (PDOException $e) {
    error_log('Erreur PDO login: ' . $e->getMessage());
    sendResponse(false, 'Erreur lors de la connexion. Veuillez réessayer.', null, 500);
} catch (Exception $e) {
    error_log('Erreur login: ' . $e->getMessage());
    sendResponse(false, 'Une erreur est survenue: ' . $e->getMessage(), null, 500);
}
?>

