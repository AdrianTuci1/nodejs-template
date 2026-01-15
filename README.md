# Architecture & Communication Flow

This diagram illustrates the data flow and responsibilities in our architecture.

## 1. Request Flow

How a request travels from the user to the database and back.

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
    
    Note over Controller: Extracts parameters (query, body)
    Controller->>Service: find(queryParams)
    
    Note over Service: Applies business logic & Utils
    Service->>Model: find() + filters
    
    Note over Model: Interacts with DB
    Model->>Database: Query
    Database-->>Model: Data (Documents)
    Model-->>Service: Mongoose Documents
    
    Service-->>Controller: Plain Objects / Data
    Note over Controller: Formats response (JSON)
    Controller-->>Client: HTTP Response (200 OK)
```

## 2. Class Structure (Inheritance vs Composition)

How classes are organized to reuse code (Base Classes) and separate responsibilities (Auth).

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

## 3. API Routes

### Auth (`/api/auth`)
- **POST** `/signup` - Register a new user
- **POST** `/login` - Login user

### Products (`/api/products`)
- **GET** `/` - Get all products
- **GET** `/:id` - Get product by ID
- **POST** `/` - Create product (Protected)
- **PUT** `/:id` - Update product (Protected)
- **DELETE** `/:id` - Delete product (Protected)

### Reviews (`/api/products/:productId/reviews`)
- **GET** `/` - Get reviews for a product
- **POST** `/` - Add a review for a product (Protected)

### Users (`/api/users`)
- **GET** `/` - Get all users
- **GET** `/:id` - Get user by ID
- **POST** `/` - Create user
- **PUT** `/:id` - Update user
- **DELETE** `/:id` - Delete user
