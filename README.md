# Guide de Validation - Projet Filmi 🎬

Ce document récapitule toutes les instructions pour tester les différents composants de l'architecture microservices du projet Filmi.

---

## 🚀 1. Démarrage de l'Environnement

Assurez-vous que Docker Desktop est lancé, puis exécutez la commande suivante à la racine du projet :

```bash
docker-compose up --build
```

---

## 📍 2. URLs et Interfaces de Gestion

| Composant | URL | Identifiants par défaut |
| :--- | :--- | :--- |
| **Frontend Angular** | `http://localhost:4200` | - |
| **API Gateway** | `http://localhost:8060` | Point d'entrée unique API |
| **Eureka Server** | `http://localhost:8761` | - |
| **RabbitMQ Management** | `http://localhost:15672` | `guest` / `guest` |
| **Keycloak Admin** | `http://localhost:8080` | `admin` / `admin` |

---

## 🧪 3. Scénarios de Test par Technologie

### 📡 Service Discovery (Eureka)
- **Action :** Ouvrez `http://localhost:8761`.
- **Validation :** Vérifiez que tous les services (`API-GATEWAY`, `AUTH-SERVICE`, `FILMI-SERVICE`, `RESERVATION-SERVICE`, etc.) sont listés avec le statut **UP**.

### 🔗 Communication Synchrone (OpenFeign)
- **Scénario :** Création d'un Film ou d'une Séance.
- **Action :** Via le Dashboard ou Postman, créez une Séance.
- **Principe :** Le `SeanceService` appelle `FilmClient` (Feign) pour vérifier l'existence du film.
- **Validation :** Si la séance est créée avec succès, la communication Feign a fonctionné. En cas d'erreur, consultez les logs du conteneur `seance-service`.

### 📨 Communication Asynchrone (RabbitMQ)
- **Scénario :** Notification de Réservation vers Paiement.
- **Action :** Effectuez une réservation via le frontend.
- **Validation :** 
    1. Ouvrez la console de gestion RabbitMQ (`http://localhost:15672`).
    2. Vérifiez que l'échange `filmi.exchange` a traité des messages.
    3. Consultez les logs du conteneur `paiement-service` : vous devriez voir un message `[PaiementService] Received reservation RabbitMQ event: ...`.

### 🎡 Messagerie Événementielle (Kafka)
- **Scénario :** Mise à jour d'une catégorie.
- **Action :** Modifiez le nom d'une catégorie.
- **Validation :** Consultez les logs du conteneur `film-service`. Vous devriez voir un log de type `[FilmService] Received category Kafka event: ...`.

### 🔐 Sécurité et IAM (Keycloak / Auth-service)
- **Scénario :** Flux d'authentification complet.
- **Action :** 
    1. Allez sur `http://localhost:4200/register` et créez un compte.
    2. Connectez-vous sur `http://localhost:4200/login`.
- **Validation :** Une fois connecté, un token JWT est stocké dans le `localStorage`. L'API Gateway valide ce token pour chaque requête vers le Dashboard.

### 🛣️ API Gateway
- **Scénario :** Accès centralisé.
- **Validation :** Toutes les requêtes réseau dans le navigateur (onglet Réseau/Network) doivent pointer vers `http://localhost:8060` et non vers les ports directs des microservices (8081, 8082, etc.).

---

## 📮 4. Test via Postman

Un fichier de collection mis à jour est disponible : `Filmi_Validation_Collection.json`.
1. Importez le fichier dans Postman.
2. Créez un **Environnement Postman** avec :
    - `baseUrl` : `http://localhost:8060`
3. Testez d'abord **01. Auth -> Login**. Le token sera automatiquement extrait et sauvegardé.
4. Testez ensuite tous les dossiers CRUD et les fonctionnalités avancées.

---

## 🛠 5. Dépannage (Troubleshooting)

- **Erreur CORS :** Si vous voyez des erreurs CORS, assurez-vous de n'avoir qu'un seul onglet de l'application ouvert et de vider le cache du navigateur.
- **Service non trouvé :** Si Eureka affiche un service en "DOWN", redémarrez-le : `docker-compose restart <service-name>`.
- **Base de données :** Les bases de données MySQL et PostgreSQL sont persistantes dans des volumes Docker. Pour les réinitialiser : `docker-compose down -v`.

---
*Document généré pour la validation finale du projet Filmi - Juin 2026*
