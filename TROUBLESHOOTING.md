# Guide de dépannage - Erreur "Failed Fetch"

Si vous rencontrez l'erreur "Failed Fetch" ou "Impossible de se connecter au serveur", suivez ces étapes :

## ✅ Vérifications étape par étape

### 1. Vérifier que XAMPP est démarré

1. Ouvrez le panneau de contrôle XAMPP
2. Vérifiez que **Apache** et **MySQL** sont démarrés (bouton vert)
3. Si ce n'est pas le cas, cliquez sur "Start" pour chaque service

### 2. Vérifier que le dossier `api` est dans `htdocs`

**Sur Mac :**
```bash
# Vérifiez que le dossier existe
ls -la /Applications/XAMPP/htdocs/api

# Si le dossier n'existe pas, copiez-le :
cp -r /Users/guyvincentdepaulmouyabi/Downloads/frui-legume-shop-main/api /Applications/XAMPP/htdocs/
```

**Sur Windows :**
```bash
# Vérifiez que le dossier existe
dir C:\xampp\htdocs\api

# Si le dossier n'existe pas, copiez-le manuellement ou avec :
xcopy "C:\chemin\vers\frui-legume-shop-main\api" "C:\xampp\htdocs\api" /E /I
```

### 3. Tester l'API directement dans le navigateur

Ouvrez votre navigateur et allez à :
- **Test de l'API** : `http://localhost/api/test.php`
- **Vous devriez voir** : Un JSON avec `"success": true`

Si vous voyez une erreur 404 :
- Le dossier `api` n'est pas dans `htdocs`
- Apache n'est pas démarré

Si vous voyez une erreur de base de données :
- La base de données `frais_maison_db` n'existe pas
- Exécutez le fichier `BDD.sql` dans phpMyAdmin

### 4. Vérifier la base de données

1. Ouvrez phpMyAdmin : `http://localhost/phpmyadmin`
2. Vérifiez que la base de données `frais_maison_db` existe
3. Si elle n'existe pas :
   - Cliquez sur l'onglet "SQL"
   - Copiez-collez le contenu de `BDD.sql`
   - Cliquez sur "Exécuter"

### 5. Vérifier les identifiants de la base de données

Ouvrez `api/config.php` et vérifiez :
```php
define('DB_USER', 'root');
define('DB_PASS', 'root'); // Changez si votre mot de passe est différent
```

### 6. Vérifier le port du serveur Vite

Si votre serveur Vite tourne sur un port différent de 8080 :

1. Modifiez `api/config.php` ligne 10 :
```php
header('Access-Control-Allow-Origin: http://localhost:VOTRE_PORT');
```

2. Modifiez aussi `api/.htaccess` si vous l'utilisez

### 7. Vérifier les logs d'erreur

**Logs Apache (Mac) :**
```bash
tail -f /Applications/XAMPP/logs/error_log
```

**Logs Apache (Windows) :**
```
C:\xampp\apache\logs\error.log
```

**Logs PHP (Mac) :**
```bash
tail -f /Applications/XAMPP/logs/php_error_log
```

### 8. Tester avec curl ou Postman

**Test d'inscription :**
```bash
curl -X POST http://localhost/api/register.php \
  -H "Content-Type: application/json" \
  -d '{"firstname":"Test","lastname":"User","email":"test@test.com","password":"test123"}'
```

**Test de connexion :**
```bash
curl -X POST http://localhost/api/login.php \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

## 🔍 Diagnostic dans la console du navigateur

1. Ouvrez la console du navigateur (F12)
2. Allez sur l'onglet "Console"
3. Essayez de vous connecter ou de vous inscrire
4. Regardez les messages d'erreur :
   - `Appel API vers: http://localhost/api/register.php` - L'URL est correcte
   - `Erreur API: ...` - Le message d'erreur vous indiquera le problème

## 🛠️ Solutions courantes

### Erreur : "Network request failed"
- **Cause** : Apache n'est pas démarré ou le dossier api n'est pas dans htdocs
- **Solution** : Vérifiez les étapes 1 et 2

### Erreur : "CORS policy"
- **Cause** : Le port dans config.php ne correspond pas au port de Vite
- **Solution** : Vérifiez l'étape 6

### Erreur : "Erreur de connexion à la base de données"
- **Cause** : MySQL n'est pas démarré ou les identifiants sont incorrects
- **Solution** : Vérifiez les étapes 1 et 5

### Erreur : "Table 'users' doesn't exist"
- **Cause** : La base de données n'a pas été créée
- **Solution** : Vérifiez l'étape 4

## 📝 Checklist rapide

- [ ] XAMPP est démarré (Apache + MySQL)
- [ ] Le dossier `api` est dans `htdocs`
- [ ] La base de données `frais_maison_db` existe
- [ ] La table `users` existe dans la base de données
- [ ] Les identifiants dans `config.php` sont corrects
- [ ] Le port dans `config.php` correspond au port de Vite
- [ ] `http://localhost/api/test.php` fonctionne dans le navigateur

## 💡 Test rapide

1. Ouvrez `http://localhost/api/test.php` dans votre navigateur
2. Si vous voyez `{"success":true,...}`, l'API fonctionne
3. Si vous voyez une erreur, suivez les étapes ci-dessus

