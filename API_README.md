# Configuration de l'API avec XAMPP

Ce guide vous explique comment configurer l'API backend PHP pour que la connexion et l'inscription fonctionnent avec votre base de données MySQL sur XAMPP.

## Prérequis

- XAMPP installé et démarré (Apache et MySQL)
- Le projet React/Vite configuré

## Étapes d'installation

### 1. Créer la base de données

1. Ouvrez phpMyAdmin dans votre navigateur : `http://localhost/phpmyadmin`
2. Cliquez sur l'onglet "SQL"
3. Copiez-collez le contenu du fichier `BDD.sql` dans l'éditeur SQL
4. Cliquez sur "Exécuter"
5. Vérifiez que la base de données `frais_maison_db` a été créée avec la table `users`

### 2. Configurer l'API PHP

1. Copiez le dossier `api` dans le répertoire `htdocs` de XAMPP :
   - Chemin Windows : `C:\xampp\htdocs\api`
   - Chemin Mac : `/Applications/XAMPP/htdocs/api`
   - Chemin Linux : `/opt/lampp/htdocs/api`

2. Si votre mot de passe MySQL n'est pas vide, modifiez le fichier `api/config.php` :
   ```php
   define('DB_PASS', 'votre_mot_de_passe');
   ```

### 3. Tester l'API

Vous pouvez tester l'API directement dans votre navigateur ou avec Postman :

- **Inscription** : `http://localhost/api/register.php`
- **Connexion** : `http://localhost/api/login.php`

### 4. Configuration CORS

Le fichier `config.php` est déjà configuré pour accepter les requêtes depuis `http://localhost:8080` (port par défaut de Vite).

Si vous utilisez un autre port, modifiez la ligne dans `api/config.php` :
```php
header('Access-Control-Allow-Origin: http://localhost:VOTRE_PORT');
```

## Structure de l'API

### Endpoint : `/api/register.php`
**Méthode** : POST  
**Body** (JSON) :
```json
{
  "firstname": "Jean",
  "lastname": "Dupont",
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

**Réponse réussie** :
```json
{
  "success": true,
  "message": "Compte créé avec succès",
  "data": {
    "id": "1",
    "firstname": "Jean",
    "lastname": "Dupont",
    "email": "jean@example.com",
    "created_at": "2024-01-01 12:00:00"
  }
}
```

### Endpoint : `/api/login.php`
**Méthode** : POST  
**Body** (JSON) :
```json
{
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

**Réponse réussie** :
```json
{
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "id": "1",
    "firstname": "Jean",
    "lastname": "Dupont",
    "email": "jean@example.com"
  }
}
```

## Dépannage

### Erreur de connexion à la base de données
- Vérifiez que MySQL est démarré dans XAMPP
- Vérifiez les identifiants dans `api/config.php`
- Vérifiez que la base de données `frais_maison_db` existe

### Erreur CORS
- Vérifiez que l'URL dans `config.php` correspond au port de votre serveur Vite
- Vérifiez que Apache est démarré dans XAMPP

### Erreur 404 sur les endpoints
- Vérifiez que le dossier `api` est bien dans `htdocs`
- Vérifiez que les fichiers PHP sont accessibles via `http://localhost/api/config.php`

## Notes de sécurité

⚠️ **Important** : Cette configuration est pour le développement uniquement. Pour la production :
- Utilisez HTTPS
- Ajoutez une validation plus stricte des données
- Implémentez un système de tokens JWT
- Utilisez des requêtes préparées (déjà fait)
- Ajoutez un rate limiting
- Configurez correctement les permissions de fichiers

