# Sportson Backend

## 1. Overview

The backend is a **.NET 10 Web API** that exposes the core business functionality for the Sportson e‑commerce platform.

It is responsible for:

- Business logic (e.g. product catalog, cart, orders, etc.)
- Data access to **MongoDB Atlas** (NoSQL database)
- Authentication / authorization (if configured)
- Serving JSON APIs for the React frontend and other clients

**Tech stack:**

- .NET 10 Web API (ASP.NET Core)
- C#
- MongoDB Atlas (cloud database)

---

## 2. Prerequisites

To run the backend locally, you need:

- **.NET SDK**: .NET 10 SDK installed. 
- Access to the shared **MongoDB Atlas** cluster:
  - Dev/test connection string
  - Database name for development (e.g. `sportson-dev`) 
- Optional tools:
  - **Postman** or `curl` (for testing API endpoints)
  - MongoDB Atlas UI access (to inspect collections/documents)  

---

## 3. Quick Start (Local Development)



1. Clone the repository and go to the backend folder:

   ```bash
   git clone <repo-url>
   cd backend
   ```

2. Restore dependencies:

   ```bash
   dotnet restore
   ```

3. Create a local environment file from the example:

   ```bash
   cp .env.example .env.local
   ```

4. Fill in the required values in .env.local (MongoDB connection string, DB name, etc.).

Ensure that:
- MongoDb__ConnectionString points to the correct MongoDB Atlas cluster.
- MongoDb__DatabaseName matches the development database.

See Section 4 – Configuration (.env, MongoDB, Key Vault) for details.

5. Run the API:

   ```bash
   dotnet run
   ```

6. Default local URLs (adjust to your actual project):

   - `http://localhost:5000`
   - `https://localhost:5001`

---

## 4. Configuration (.env, MongoDB, Key Vault)

This section explains how configuration works for local development and Azure.

### 4.1 Config files

- `appsettings.json` – default configuration.
- `appsettings.Development.json` – local development overrides.
- `.env.example` – example environment variable keys required for the backend.

### 4.2 Important settings (names only, no real values)

Configuration keys in `appsettings*.json`:

- `MongoDb:ConnectionString` – MongoDB Atlas connection string. 
- `MongoDb:DatabaseName` – MongoDB database name.
- Authentication / JWT (if used), for example:
  - `Authentication:Authority`
  - `Authentication:Audience`
  - `Jwt:Issuer`
  - `Jwt:Audience`
  - `Jwt:Key`

> In environment variables, ASP.NET Core maps double underscores `__` to colons `:`  
> For example: `MongoDb__ConnectionString` → `MongoDb:ConnectionString`.   

### 4.3 Local configuration via `.env.local`

For local development, we use an env file to provide configuration values as environment variables.

1. From the `backend` folder, create a local env file:

   ```bash
   cd backend
   cp .env.example .env.local
   ```

2. Open `.env.local` and set the required values (example):

   ```env
   MongoDb__ConnectionString=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
   MongoDb__DatabaseName=sportson-dev

   Jwt__Issuer=https://localhost
   Jwt__Audience=sportson-api
   Jwt__Key=local-dev-secret-key-change-this
   ```

   MongoDb__ConnectionString / MongoDb__DatabaseName configure the MongoDB Atlas connection.

   These values must be correctly set for the backend to start without connection errors and to access MongoDB collections.
   - `Jwt__*` values are for **local development only**.

3. Make sure `.env.local` is ignored by Git and never committed (see `.gitignore`).

Non-secret local values can live in `appsettings.Development.json`, but secrets (connection strings, keys) should only be stored in `.env.local` or your local environment.

### 4.4 Azure configuration (Key Vault + App Service)

In Azure:

- Secrets (MongoDB connection string, JWT keys, etc.) are stored in **Azure Key Vault**.  
- The App Service uses **Managed Identity** to access Key Vault securely.  
- Configuration is injected into the application via:
  - App Service **Application Settings** (environment variables)
  - Optional Key Vault configuration provider

Key points:

- No production secrets are stored in source control.
- To rotate a secret, update Key Vault / App Service settings; no code changes are required.

---

## 5. Database Architecture

This section describes the role and structure of the database in the system 

- **Database technology**: **MongoDB Atlas** (managed cloud MongoDB).  

### 5.1 Environments

- **Development / Test**
  - Shared MongoDB Atlas dev/test cluster.
  - Example database: `sportson-dev`.
  - Collections may include:
    - `products`
    - `orders`
    - `users`
    - `news`
    - other domain-specific collections.

- **Production**
  - Either a separate Atlas cluster or a dedicated production database.
  - Strictly controlled access; connection string only available via Key Vault / App Service configuration.

### 5.2 Backend responsibilities

- Define domain models mapping to MongoDB documents.
- Encapsulate all MongoDB access behind repositories/services.
- Enforce validation and business rules before reading/writing data.
- Ensure that the frontend and other clients **never** talk directly to MongoDB.

---

## 6. Connectivity Check (Backend ↔ MongoDB)

This section documents how to verify that the backend can connect to MongoDB Atlas in **local development**.

### 6.1 Preparation

1. Complete **Quick Start** (Section 3) and ensure `.env.local` is configured (Section 4.3).  
2. Start the backend from the project folder that contains the `.csproj`:

   ```bash
   cd backend/Sportson_Intranet/Sportson_Intranet
   dotnet run
   ```

3. Confirm the application starts without MongoDB-related exceptions in the logs.
   If the connection string is incorrect or missing, the application will fail to connect and may throw exceptions during startup or when calling endpoints.

### 6.2 Verification steps (API-based)

Use **Postman**, **curl**, or a browser to call an endpoint that actually touches MongoDB.

Example endpoints (replace with your real routes):

1. **Read (GET)**

   ```http
   GET http://localhost:5000/api/news
   ```

   - Should query a MongoDB collection (e.g. `news`) and return documents as JSON.

2. **Write (POST)** – if available:

   ```http
   POST http://localhost:5000/api/news
   Content-Type: application/json

   {
     "title": "Test news item",
     "content": "Created during MongoDB connectivity check."
   }
   ```

   - Should insert a document into MongoDB and return `201 Created` or `200 OK`.

3. Optionally, log into **MongoDB Atlas UI** and verify:
   - The `GET` is reading from the correct collection.
   - The `POST` created a document with expected values. 

If a health endpoint includes DB checks, you can also call:

```http
GET http://localhost:5000/health
```

### 6.3 Expected result

Connectivity is considered **successful** when:

  The MongoDB connection string is correctly configured and used by the application.
- The backend starts without MongoDB connection errors/timeouts.
- A read endpoint returns `200 OK` and JSON data coming from MongoDB (not hard-coded).
- A write endpoint (if tested) returns success status and the new document appears in MongoDB Atlas.
- Logs do not show connection failures for MongoDB during these requests.



---

## 7. Git Workflow

The project uses a **task-based Git workflow** with protected `main` and `Dev` branches.

Typical flow for a backend task:

```bash
git checkout Dev
git pull origin Dev
git checkout -b task-<id>-short-description

# implement the task
git add .
git commit -m "Task <id>: short description"
git push -u origin task-<id>-short-description
```

Then:

- Open a **Pull Request** from `task-<id>-short-description` into `Dev`.
- Wait for:
  - CI pipeline to succeed.
  - Required code reviews / approvals.
- Merge and delete the task branch.

For repository-wide rules (branch naming, protection, etc.), see the **root `README.md` – Git Workflow** section.

---

## 8. Build & CI

### 8.1 Local build

From the `backend` folder:

```bash
dotnet build
```

Run tests (if present):

```bash
dotnet test
```

### 8.2 CI (Azure DevOps)

The backend CI pipeline typically performs:

1. **Restore**

   ```bash
   dotnet restore
   ```

2. **Build**

   ```bash
   dotnet build --configuration Release
   ```

3. **Test**

   ```bash
   dotnet test --configuration Release
   ```

A PR into `Dev` should only be completed when the CI run is **green**.

---

## 9. API Overview (Business)

This section gives a **business-level** overview of the main API areas

Typical business areas:

- **Products**
  - Browse catalog
  - View product details

- **Orders**
  - Create new order
  - View order status

- **Users / Accounts**
  - User profile / account-related operations (if implemented)

- **News / Content**
  - List news items
  - Manage content (if admin features exist)

For the full, up-to-date list of endpoints (including routes, methods, and schemas), see **Swagger** (Section 10).

---

## 10. Health Checks & Swagger

### 10.1 Health checks

If health checks are implemented:

- Health endpoint example:

  ```http
  GET /health
  ```

- Expected:

  - HTTP `200 OK`
  - Simple JSON payload, e.g.:

    ```json
    {
      "status": "Healthy"
    }
    ```

- May include:
  - Application liveness
  - Database connectivity
  - Other external dependencies

This endpoint is useful for local diagnostics and for readiness/liveness probes in container/orchestration environments.

### 10.2 Swagger (API documentation)

If Swagger is enabled:

- With the backend running locally, open:

  - `https://localhost:5001/swagger`
  - or `http://localhost:5000/swagger`

- Swagger UI allows you to:
  - Discover all available endpoints.
  - Inspect request/response schemas.
  - Execute test calls directly from the browser.

---

## 11. Deployment Notes

This section summarizes how the backend is deployed in Azure and how production configuration is managed securely.

- The backend is deployed to **Azure App Service**.  
- Deployment is triggered **automatically** through Azure DevOps when:
  - Changes are merged into the designated branch (e.g. `main` or `Dev` → staging).
  - CI pipeline completes successfully.

- Environment-specific settings (e.g. MongoDB connection, JWT keys) are managed through:
  - Azure App Service **Configuration** (App Settings / environment variables)  
  - **Azure Key Vault** for secrets

- No production secrets are stored:
  - In source control
  - In this README
  - In `appsettings*.json` checked into Git

Any changes to production configuration are made in Azure (App Service + Key Vault) rather than in the code.

---

## 12. Project Structure

High-level structure of the backend project:

- `Controllers/`  
  - API controllers that define HTTP endpoints and handle HTTP requests/responses.

- `Models/`  
  - Domain models and DTOs representing data used across the API.

- `Services/`  
  - Business logic, domain services, and application orchestration.

- `Repositories/`  
  - Data access layer for MongoDB (queries, collection access).

- `Configuration/` (if present)  
  - Configuration classes, options patterns, and dependency injection setup.

- `Tests/` (if present)  
  - Unit and integration tests for backend components.

Adjust folder names/descriptions to match your actual solution if they differ.
---

## 13. Cloud Hosting & Database Decision

### Azure App Service

Azure App Service is used in this project to host and run the backend API in the cloud. It allows the team to deploy the ASP.NET Web API without managing servers manually. App Service provides built-in capabilities such as managed hosting, automatic scaling, secure HTTPS endpoints, logging, and seamless integration with Azure DevOps CI/CD pipelines. This enables faster deployments and reliable application performance.

### MongoDB Atlas

MongoDB Atlas was chosen as the database solution because it is a fully managed cloud database service that is easy to configure and scale. It offers a free tier, making it cost-effective for development and testing environments. Atlas supports automatic scaling, backups, and high availability across regions. It integrates easily with the backend using a connection string and works well with cloud platforms like Azure. This makes it a flexible and scalable choice for storing application data.



