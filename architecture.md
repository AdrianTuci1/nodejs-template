# Architecture & Communication Flow

Această diagramă ilustrează fluxul datelor și responsabilitățile în arhitectura noastră.

## 1. Fluxul unei Cereri (Request Flow)

Cum călătorește o cerere de la utilizator până la baza de date și înapoi.

```mermaid
sequenceDiagram
    participant Client
    participant Route as Route (Router)
    participant Controller
    participant Service
    participant Model
    participant Database

    Note over Client, Route: HTTP Request (ex: GET /products)
    Client->>Route: Request
    Route->>Controller: find(req, res)
    
    Note over Controller: Extrage parametrii (query, body)
    Controller->>Service: find(queryParams)
    
    Note over Service: Aplică logica de business & Utils
    Service->>Model: find() + filters
    
    Note over Model: Interacționează cu DB
    Model->>Database: Query
    Database-->>Model: Data (Documents)
    Model-->>Service: Mongoose Documents
    
    Service-->>Controller: Plain Objects / Data
    Note over Controller: Formatează răspunsul (JSON)
    Controller-->>Client: HTTP Response (200 OK)
```

## 2. Structura Claselor (Inheritance vs Composition)

Cum sunt organizate clasele pentru a refolosi codul (Base Classes) și pentru a separa responsabilitățile (Auth).

```mermaid
classDiagram
    %% Base Classes
    class BaseService {
        +create(data)
        +find(query)
        +findById(id)
        +update(id, data)
        +delete(id)
    }
    class BaseController {
        +create(req, res)
        +find(req, res)
        +findById(req, res)
        +update(req, res)
        +delete(req, res)
    }

    %% Product Module (Standard CRUD - Inheritance)
    class ProductService
    class ProductController
    BaseService <|-- ProductService : extends
    BaseController <|-- ProductController : extends
    ProductController --> ProductService : uses

    %% Auth Module (Functional - Composition)
    class AuthService {
        +login(email, pass)
        +signup(data)
    }
    class AuthController {
        +login(req, res)
        +signup(req, res)
    }
    class UserService
    
    BaseService <|-- UserService : extends
    AuthService o-- UserService : uses (Composition)
    AuthController --> AuthService : uses

    %% Utils
    class APIFeatures {
        +filter()
        +sort()
        +paginate()
    }
    ProductService ..> APIFeatures : uses
    UserService ..> APIFeatures : uses
```

### Explicație

1.  **Routes**: Doar mapează un URL (ex: `/signup`) către o funcție din Controller. Nu conțin logică.
2.  **Controller**: "Dirijorul".
    *   Primește `req` (cererea) și `res` (răspunsul).
    *   Nu face calcule complexe.
    *   Doar extrage datele și le dă Service-ului.
    *   Trimite răspunsul final (`res.json`).
3.  **Service**: "Munictorul".
    *   Conține "creierul" aplicației (logica de business).
    *   Ex: Validări, calcule, decizii.
    *   Lucrează cu date pure, nu știe de HTTP (`req` sau `res`).
4.  **Model**: "Schema".
    *   Definește structura datelor în DB.
    *   Are metode simple de acces la date (`save`, `findOne`).
