# ⚡ Solution Rapide - Erreur 401 Login

## 🎯 Le problème en 1 phrase

**Vous essayez de vous connecter avec un compte qui n'existe pas.**

## ✅ La solution en 3 étapes

### 1️⃣ Créer un compte

Allez sur : **http://localhost:4200/register**

Remplissez :
- Nom : `Test`
- Email : `test@test.com`
- Mot de passe : `test123`

Cliquez sur **S'inscrire**

### 2️⃣ Vous êtes connecté !

Après l'inscription, vous êtes automatiquement connecté et redirigé vers les produits.

### 3️⃣ Pour vous reconnecter plus tard

Allez sur : **http://localhost:4200/login**

Utilisez :
- Email : `test@test.com`
- Mot de passe : `test123`

---

## 🔧 Ce que j'ai amélioré

✅ Messages d'erreur plus clairs
✅ Nettoyage automatique des espaces
✅ Lien vers l'inscription si erreur 401
✅ Logs de debug dans la console

---

## ⚠️ Important

- Le backend d'authentification doit tourner sur le **port 9108**
- Vous devez créer un compte AVANT de vous connecter
- L'email et le mot de passe sont sensibles à la casse

---

## 🆘 Toujours une erreur ?

1. Vérifiez que le backend est démarré : `http://localhost:9108`
2. Regardez la console du navigateur (F12) pour les logs
3. Vérifiez les logs du backend Spring Boot
