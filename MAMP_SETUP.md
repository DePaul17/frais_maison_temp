# Guide de démarrage avec MAMP

Ce guide vous explique comment configurer et démarrer le projet avec MAMP sur macOS.

## 📋 Prérequis

- MAMP installé sur votre Mac
- Node.js et npm installés
- Le projet dans `/Applications/MAMP/htdocs/frui-legume-shop-main/`

## 🚀 Étapes de démarrage

### 1. Démarrer MAMP

1. Ouvrez l'application **MAMP** (ou **MAMP PRO** si vous l'utilisez)
2. Cliquez sur le bouton **"Start Servers"** pour démarrer Apache et MySQL
3. Vérifiez que les deux serveurs sont démarrés (indicateurs verts)

**Ports par défaut de MAMP :**
- Apache : `http://localhost:8888`
- MySQL : Port `8889`
- phpMyAdmin : `http://localhost:8888/phpMyAdmin`

### 2. Créer la base de données

1. Ouvrez phpMyAdmin dans votre navigateur : `http://localhost:8888/phpMyAdmin`
2. Cliquez sur l'onglet **"SQL"** en haut
3. Copiez-collez le contenu du fichier `BDD.sql` dans l'éditeur SQL
4. Cliquez sur **"Exécuter"**
5. Vérifiez que la base de données `frais_maison_db` a été créée avec la table `users`

### 3. Vérifier la configuration de la base de données

Le fichier `api/config.php` est déjà configuré pour MAMP avec :
- Host : `localhost:8889` (port MySQL de MAMP)
- User : `root`
- Password : `root`
- Database : `frais_maison_db`

Si vous avez modifié le mot de passe MySQL dans MAMP, mettez à jour `api/config.php` :
```php
define('DB_PASS', 'votre_mot_de_passe');
```

### 4. Tester l'API

Ouvrez votre navigateur et allez à :
- **Test de l'API** : `http://localhost:8888/frui-legume-shop-main/api/test.php`
- **Vous devriez voir** : Un JSON avec `"success": true` et les informations de la base de données

Si vous voyez une erreur :
- **404** : Vérifiez que le projet est bien dans `/Applications/MAMP/htdocs/frui-legume-shop-main/`
- **Erreur de base de données** : Vérifiez que MySQL est démarré et que la base de données existe

### 5. Installer les dépendances du frontend

Ouvrez un terminal et naviguez vers le projet :
```bash
cd /Applications/MAMP/htdocs/frui-legume-shop-main
npm install
```

### 6. Démarrer le serveur de développement

Dans le même terminal :
```bash
npm run dev
```

Le frontend sera accessible sur : `http://localhost:8080`

### 7. Vérifier que tout fonctionne

1. Le frontend React devrait être accessible sur `http://localhost:8080`
2. L'API devrait répondre sur `http://localhost:8888/frui-legume-shop-main/api/test.php`
3. Essayez de vous inscrire ou de vous connecter depuis le frontend

## 🔧 Configuration des ports

### Si MAMP utilise des ports différents

Si vous avez modifié les ports dans MAMP :

1. **Port Apache** : Modifiez `src/lib/api.ts` :
```typescript
const API_BASE_URL = 'http://localhost:VOTRE_PORT/frui-legume-shop-main/api';
```

2. **Port MySQL** : Modifiez `api/config.php` :
```php
define('DB_HOST', 'localhost:VOTRE_PORT_MYSQL');
```

3. **Port Vite** : Si Vite utilise un port différent de 8080, modifiez `api/config.php` et `api/.htaccess` :
```php
header('Access-Control-Allow-Origin: http://localhost:VOTRE_PORT');
```

## 🐛 Dépannage

### L'API ne répond pas

1. Vérifiez que MAMP est démarré (Apache et MySQL)
2. Testez `http://localhost:8888/frui-legume-shop-main/api/test.php` dans le navigateur
3. Vérifiez les logs Apache dans MAMP

### Erreur de connexion à la base de données

1. Vérifiez que MySQL est démarré dans MAMP
2. Vérifiez que la base de données `frais_maison_db` existe dans phpMyAdmin
3. Vérifiez les identifiants dans `api/config.php` (root/root par défaut)
4. Vérifiez que le port MySQL est correct (8889 par défaut)

### Erreur CORS

1. Vérifiez que le port dans `api/config.php` correspond au port de Vite (8080 par défaut)
2. Vérifiez que le frontend tourne bien sur le port configuré

### Le frontend ne se connecte pas à l'API

1. Vérifiez que l'URL dans `src/lib/api.ts` est correcte : `http://localhost:8888/frui-legume-shop-main/api`
2. Ouvrez la console du navigateur (F12) pour voir les erreurs
3. Vérifiez que MAMP est démarré

## 📝 Checklist rapide

- [ ] MAMP est démarré (Apache + MySQL)
- [ ] Le projet est dans `/Applications/MAMP/htdocs/frui-legume-shop-main/`
- [ ] La base de données `frais_maison_db` existe
- [ ] La table `users` existe dans la base de données
- [ ] Les identifiants dans `api/config.php` sont corrects
- [ ] `http://localhost:8888/frui-legume-shop-main/api/test.php` fonctionne
- [ ] Le frontend tourne sur `http://localhost:8080`
- [ ] Les dépendances npm sont installées

## 💡 Test rapide

1. Ouvrez `http://localhost:8888/frui-legume-shop-main/api/test.php` dans votre navigateur
2. Si vous voyez `{"success":true,...}`, l'API fonctionne ✅
3. Si vous voyez une erreur, suivez les étapes de dépannage ci-dessus

## 🔗 URLs importantes

- **Frontend** : `http://localhost:8080`
- **API Test** : `http://localhost:8888/frui-legume-shop-main/api/test.php`
- **phpMyAdmin** : `http://localhost:8888/phpMyAdmin`
- **Inscription API** : `http://localhost:8888/frui-legume-shop-main/api/register.php`
- **Connexion API** : `http://localhost:8888/frui-legume-shop-main/api/login.php`

