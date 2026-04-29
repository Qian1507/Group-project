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

3. Configure local secrets (see Section 4.3 for details):
   - Use **user secrets** (recommended), or
   - Add values to `appsettings.Development.json` (local only, never commit)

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

### 4.3 Local configuration

For local development, use one of these approaches:

**Option 1: User Secrets (recommended)**

```bash
cd backend/Sportson_Intranet/Sportson_Intranet
dotnet user-secrets set "MongoDb:ConnectionString" "mongodb+srv://..."
dotnet user-secrets set "MongoDb:DatabaseName" "sportson-dev"
dotnet user-secrets set "Jwt:Key" "local-dev-secret-key"
```

**Option 2: appsettings.Development.json (local only)**

Add sensitive values to `appsettings.Development.json` (ensure it's in `.gitignore`):

```json
{
  "MongoDb": {
    "ConnectionString": "mongodb+srv://...",
    "DatabaseName": "sportson-dev"
  },
  "Jwt": {
    "Key": "local-dev-secret-key"
  }
}
```

> Never commit real secrets to source control.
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
- - Ensure that the frontend and other clients communicate with the database **only through the backend API**, never directly.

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

The backend exposes APIs for the following business areas:

- **News (Nyheter)**
  - List and manage news items

- **Campaigns (Kampanjer)**
  - View and manage promotional campaigns

- **Order Central (OrderCentral)**
  - Create and track orders
  - Order management functionality

- **Store Service (Butiksservice)**
  - Store-related operations and services

- **Suppliers (Leverantörer)**
  - Supplier information and management

- **Contacts (Kontakter)**
  - Contact management

- **Support**
  - Support-related functionality

For the full list of endpoints, see **Swagger** (Section 10).

---

## 10. Health Checks & Swagger


### 10.1 Swagger (API documentation)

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
The frontend production build is copied into the backend `wwwroot/` folder, allowing the backend to serve the SPA as static files in Azure App Service.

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
  - API controllers that define HTTP endpoints and handle HTTP requests and responses.

- `Models/`
  - Domain models and DTOs representing data used across the API.

- `Services/`
  - Business logic, domain services, and application orchestration.

- `wwwroot/`
  - Static files served by the backend application.
  - In production, the built frontend files are copied here and served by ASP.NET Core.

- `Tests/` 
  - Unit and integration tests for backend components.

Adjust folder names and descriptions to match the actual solution structure if they differ.

## 13. Cloud Hosting & Database

### Azure App Service

The backend is hosted on **Azure App Service**, a fully managed platform that provides:
- Automatic deployment via Azure DevOps CI/CD
- Built-in HTTPS, logging, and diagnostics
- Easy integration with other Azure services (Key Vault, Application Insights)

This eliminates the need to manage servers manually and enables rapid deployments.

### MongoDB Atlas

**MongoDB Atlas** is used as the cloud database because:
- Fully managed NoSQL database with automatic scaling and backups
- Easy integration with .NET via connection string
- Free tier available for development and testing
- Multi-region support and high availability

Atlas runs independently but integrates seamlessly with Azure-hosted applications.

