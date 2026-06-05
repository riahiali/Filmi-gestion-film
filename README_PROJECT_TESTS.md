# FILMI - Complete Microservices Architecture Specification

This document describes the target architecture for the FILMI cinema management platform.

---

## 1. Project Overview

FILMI is a distributed cinema management platform built with a microservices architecture.

### Main goals

- Centralized API Gateway
- Service discovery with Eureka
- Event-driven communication with RabbitMQ
- Secure access with Keycloak and JWT
- Frontend built with Angular 20+
- Database per service
- Dockerized full stack deployment

---

## 2. Global Architecture

### Frontend

Technology stack:

- Angular 20+
- Angular Material
- Bootstrap

Frontend modules:

1. Authentication
2. Films
3. Categories
4. Reservations
5. Paiements
6. Salles
7. Séances
8. Dashboard

---

### Backend Platform

Infrastructure services:

- Eureka Server
- API Gateway
- RabbitMQ
- Keycloak
- Docker and Docker Compose
- OpenFeign communication
- Config Server, optional but recommended

---

## 3. Team Microservice

Technology:

- NestJS
- PostgreSQL

Purpose:

- Spectateur authentication service

### Entity: Spectateur

Fields:

- id
- nom
- prenom
- email
- password
- telephone
- dateInscription
- role

### Authentication features

- Sign up
- Sign in
- Sign out
- JWT authentication
- Refresh token
- Forgot password
- Profile management

### Endpoints

- POST /auth/register
- POST /auth/login
- POST /auth/logout
- GET /auth/profile
- PUT /auth/profile
- DELETE /auth/profile

### Advanced features

1. Email verification
2. Password reset

---

## 4. Spring Boot Microservices Standards

Each Spring Boot service must include:

- CRUD operations
- Service layer
- DTOs
- Validation
- Swagger / OpenAPI
- Exception handling
- Unit tests
- Integration tests
- Dockerfile

---

## 5. Category Microservice

### Database

- MySQL

### Entity: Category

Fields:

- id
- nom
- description

### CRUD

- Create category
- Get category
- Update category
- Delete category
- List categories

### Advanced features

1. Search category by name
2. Statistics: number of films per category

### RabbitMQ event

- CategoryCreatedEvent

---

## 6. Film Microservice

### Database

- MySQL

### Entity: Film

Fields:

- id
- titre
- description
- duree
- affiche
- dateSortie
- categorieId

### CRUD

- Create film
- Get film
- Update film
- Delete film
- List films

### Advanced features

1. Search films by category
2. Top rated / most reserved films

### OpenFeign communication

- Film -> Category

Validate category existence before film creation.

### RabbitMQ events

- FilmCreatedEvent
- FilmUpdatedEvent

---

## 7. Salle Microservice

### Database

- MySQL

### Entity: Salle

Fields:

- id
- nom
- capacite
- typeSalle
- statut

### CRUD

- Create salle
- Get salle
- Update salle
- Delete salle
- List salles

### Advanced features

1. Available seats calculation
2. Salle occupancy statistics

### RabbitMQ events

- SalleCreatedEvent
- SalleUpdatedEvent

---

## 8. Seance Microservice

### Database

- MySQL

### Entity: Seance

Fields:

- id
- dateHeure
- prix
- filmId
- salleId

### CRUD

- Create seance
- Get seance
- Update seance
- Delete seance
- List seances

### Advanced features

1. Upcoming sessions
2. Revenue estimation

### OpenFeign communications

- Seance -> Film
- Seance -> Salle

### RabbitMQ event

- SeanceCreatedEvent

---

## 9. Reservation Microservice

### Database

- MySQL

### Entity: Reservation

Fields:

- id
- nomClient
- nombrePlaces
- montant
- statut
- seanceId
- spectateurId

### CRUD

- Create reservation
- Get reservation
- Update reservation
- Delete reservation
- List reservations

### Advanced features

1. Confirm reservation
2. Reservation history by spectateur

### OpenFeign communications

- Reservation -> Seance
- Reservation -> Spectateur

### RabbitMQ events

- ReservationCreatedEvent
- ReservationConfirmedEvent
- ReservationCancelledEvent

---

## 10. Paiement Microservice

### Database

- MySQL

### Entity: Paiement

Fields:

- id
- montant
- datePaiement
- modePaiement
- statut
- reservationId

### CRUD

- Create paiement
- Get paiement
- Update paiement
- Delete paiement
- List paiements

### Advanced features

1. Generate invoice PDF
2. Revenue dashboard

### OpenFeign communication

- Paiement -> Reservation

### RabbitMQ events

- PaiementCreatedEvent
- PaiementValidatedEvent

---

## 11. Inter-Service Communications

Mandatory OpenFeign scenarios:

### Scenario 1

Reservation Service -> Seance Service

Verify session availability before reservation.

### Scenario 2

Paiement Service -> Reservation Service

Verify reservation status before payment.

### Scenario 3

Film Service -> Category Service

Validate category existence.

### Scenario 4

Seance Service -> Film Service

Retrieve film details.

### Scenario 5

Seance Service -> Salle Service

Retrieve salle details.

### Scenario 6

Reservation Service -> Spectateur Service (NestJS)

Retrieve user profile.

---

## 12. RabbitMQ Communications

Exchange:

- filmi.exchange

Queues:

- reservation.queue
- paiement.queue
- film.queue
- seance.queue
- salle.queue
- category.queue

Routing keys:

- reservation.created
- reservation.confirmed
- reservation.cancelled
- paiement.created
- paiement.validated
- film.created
- seance.created
- salle.created
- category.created

---

## 13. API Gateway

Port:

- 8060

Routes:

- /auth/** -> auth-service
- /categories/** -> category-service
- /films/** -> film-service
- /salles/** -> salle-service
- /seances/** -> seance-service
- /reservations/** -> reservation-service
- /paiements/** -> paiement-service

Gateway requirements:

- JWT validation
- Keycloak integration
- Global exception handler
- CORS
- Rate limiting
- Request logging

---

## 14. Eureka Configuration

All services must register automatically.

Registered services:

- api-gateway
- eureka-server
- category-service
- film-service
- salle-service
- seance-service
- reservation-service
- paiement-service
- auth-service

Validate through Eureka Dashboard.

---

## 15. Keycloak Integration

Realm:

- FILMI

Roles:

- ADMIN
- EMPLOYEE
- SPECTATEUR

Permissions:

- ADMIN: full access
- EMPLOYEE: manage films, seances, salles
- SPECTATEUR: reserve, pay, consult profile

Security requirements:

- Secure every endpoint
- Use OAuth2 Resource Server
- Use Keycloak JWT validation

---

## 16. Angular Frontend Requirements

Pages:

- Login
- Register
- Dashboard
- Films
- Categories
- Salles
- Seances
- Reservations
- Paiements
- Admin Panel

Features:

- JWT authentication
- Guards
- Interceptors
- Role-based navigation
- Responsive design
- Dark mode
- Toast notifications
- Pagination
- Search
- Filtering
- Charts

---

## 17. Dockerization

Dockerfile required for:

- Angular
- Auth Service
- Category Service
- Film Service
- Salle Service
- Seance Service
- Reservation Service
- Paiement Service
- Gateway
- Eureka
- Keycloak

Docker Compose must launch:

- MySQL
- PostgreSQL
- RabbitMQ
- Keycloak
- Eureka
- Gateway
- All Spring services
- NestJS service
- Angular frontend

Single command:

- docker compose up --build

---

## 18. Testing Requirements

### Unit tests

- Service layer
- Repository layer
- Controller layer

### Integration tests

### Documentation and artifacts

- Postman collection
- Swagger documentation

### Coverage target

- Minimum 80%

---

## 19. Deliverables

Provide:

- Full source code
- README
- Architecture diagram
- Docker configuration
- Postman collection
- Swagger documentation
- Database scripts

---

## 20. Suggested Development Order

1. Set up Eureka, Gateway, RabbitMQ, Keycloak, and databases
2. Implement Category and Film services
3. Implement Salle and Seance services
4. Implement Reservation and Paiement services
5. Implement NestJS Spectateur service
6. Build the Angular frontend
7. Add tests and API documentation
8. Containerize everything with Docker Compose

---

## 21. Notes

- Prefer OpenFeign for synchronous service-to-service communication.
- Prefer RabbitMQ for asynchronous domain events.
- Secure all public routes through the Gateway.
- Keep each microservice independently deployable.
- Use service-specific databases only.

---

## 22. Architecture Diagram

```mermaid
flowchart LR
	U[Users] --> A[Angular Frontend]
	A --> G[API Gateway]

	G --> C[Category Service]
	G --> F[Film Service]
	G --> S[Salle Service]
	G --> SE[Seance Service]
	G --> R[Reservation Service]
	G --> P[Paiement Service]
	G --> N[NestJS Auth Service]

	A --> K[Keycloak]
	G --> K

	C <--> E[Eureka Server]
	F <--> E
	S <--> E
	SE <--> E
	R <--> E
	P <--> E
	N <--> E
	G <--> E

	C --> MQ[RabbitMQ]
	F --> MQ
	S --> MQ
	SE --> MQ
	R --> MQ
	P --> MQ

	C --> CM[(MySQL)]
	F --> FM[(MySQL)]
	S --> SM[(MySQL)]
	SE --> SEM[(MySQL)]
	R --> RM[(MySQL)]
	P --> PM[(MySQL)]
	N --> NP[(PostgreSQL)]
```