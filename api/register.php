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
if (!isset($input['firstname']) || !isset($input['lastname']) || !isset($input['email']) || !isset($input['password'])) {
    sendResponse(false, 'Tous les champs sont requis', null, 400);
}

$firstname = trim($input['firstname']);
$lastname = trim($input['lastname']);
$email = trim($input['email']);
$password = $input['password'];

// Validation basique
if (empty($firstname) || empty($lastname) || empty($email) || empty($password)) {
    sendResponse(false, 'Tous les champs sont requis', null, 400);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(false, 'Email invalide', null, 400);
}

if (strlen($password) < 6) {
    sendResponse(false, 'Le mot de passe doit contenir au moins 6 caractères', null, 400);
}

try {
    $pdo = getDBConnection();
    
    // Vérifier si l'email existe déjà
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        sendResponse(false, 'Cet email est déjà utilisé', null, 409);
    }
    
    // Hasher le mot de passe
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    // Insérer l'utilisateur
    $stmt = $pdo->prepare("INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)");
    $stmt->execute([$firstname, $lastname, $email, $hashedPassword]);
    
    // Récupérer l'utilisateur créé
    $userId = $pdo->lastInsertId();
    $stmt = $pdo->prepare("SELECT id, firstname, lastname, email, created_at FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch();
    
    // Convertir l'ID en string pour correspondre au type TypeScript
    $user['id'] = (string)$user['id'];
    
    sendResponse(true, 'Compte créé avec succès', $user, 201);
    
} catch (PDOException $e) {
    error_log('Erreur PDO register: ' . $e->getMessage());
    sendResponse(false, 'Erreur lors de la création du compte. Veuillez réessayer.', null, 500);
} catch (Exception $e) {
    error_log('Erreur register: ' . $e->getMessage());
    sendResponse(false, 'Une erreur est survenue: ' . $e->getMessage(), null, 500);
}
?>

