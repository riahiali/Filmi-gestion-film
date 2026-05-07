# Projet Filmi - Microservice Réservation & Métier (Évaluation 02 Mai)

Ce README contient toutes les structures de votre projet, les tests Postman à utiliser lors de votre validation et une explication claire de vos implémentations.

---

## 1. Démarrage de l'infrastructure globale

### A. Backends & Infrastructure Spring (Gateway, Eureka, RabbitMQ, MySQL)
Ouvrez un terminal à la racine (`Filmi-gestion-film`) :
```bash
./reservation-service/mvnw clean package -DskipTests -f reservation-service/pom.xml
# et faire de même pour api-gateway, config-server, eureka-server, etc..
docker-compose up --build
```
> La **Gateway** sera disponible sur `http://localhost:8060`. C'est le centre de communication principal de votre projet.

### B. Backend équipe (NestJS / NodeJS + PostgreSQL)
Ouvrez un terminal séparé sur `equipe-microservice-nest`:
```bash
cd equipe-microservice-nest
npm install
npm run start
```
> Il tourne sur **http://localhost:3000** et contient le service de paiement (appel synchrone).

### C. Frontend Applicatif (Angular)
Ouvrez un terminal séparé sur `frontend-angular`:
```bash
cd frontend-angular
npm run start
```
> Votre FrontEnd tourne sur **http://localhost:4200**.

---

## 2. Validation Métier & Appels (Tests pour POSTMAN)
Toutes les requêtes Postman doivent impérativement transiter par la **Gateway** (Port 8060) comme précisé dans vos instructions, avant d'atteindre le microservice Réservation.

### Route 0 : Vérifier que le microservice Réservation répond bien
Crée ou vérifie que le port Gateway route vers votre service :
- **Méthode** : `GET`
- **URL** : `http://localhost:8060/reservation-service/api/reservations`
- **Réponse attendue** : un tableau vide `[]` ou la liste de vos réservations.

### Route 1 : Créer une Réservation (CRUD - Create)
- **Méthode** : `POST`
- **URL** : `http://localhost:8060/reservation-service/api/reservations`
- **Headers** : `Content-Type = application/json`
- **Body / Raw (JSON)** :
```json
{
  "nomClient": "Ben Mabrouk",
  "filmId": 12,
  "montant": 25.50
}
```
*Ici, le statut de la réservation sera généré automatiquement à "EN_ATTENTE"*

### Route 2 : Confirmer la Réservation (Le Métier + RabbitMQ)
*Note : Cette route exécute le comportement métier avancé.*
- **Méthode** : `PUT`
- **URL** : `http://localhost:8060/reservation-service/api/reservations/1/confirmer`
- **Explication lors de l'oral** : Quand on appelle cet endpoint, le service Réservation va changer le statut en `"CONFIRMEE"`, puis va envoyer **un événement asynchrone** dans une file RabbitMQ appelé `"reservationExchange"` grâce au `RabbitTemplate`. Le frontend (Angular) se rafraichira pour afficher la confirmation.

### Route 3 : Tester l'autre équipe (NestJS Paiement Synchrone)
- **Méthode** : `POST`
- **URL** : `http://localhost:3000/api/paiements`
- **Body / Raw (JSON)** :
```json
{
  "reservationId": 1,
  "montant": 25.50
}
```
- **Explication lors de l'oral** : Si le professeur vous demande les 2 scénarios de communication, vous avez :
  1. La **communication Asynchrone** (RabbitMQ) dans la confirmation.
  2. La **communication Synchrone** (Simulable vers NestJS / OpenFeign) qui consommerait cette route externe Nest.

### Route 4 : Annuler (CRUD - Delete)
- **Méthode** : `DELETE`
- **URL** : `http://localhost:8060/reservation-service/api/reservations/1`
- **Réponse** : Code 200 (Success, Réservation annulée passée en "ANNULEE").