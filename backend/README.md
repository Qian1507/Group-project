# Backend

## 1. Overview
- Short description of the backend API.
- Main responsibilities (business logic, data access, authentication, etc.).
- Tech stack (e.g. .NET 8 Web API, C#, MongoDB / Azure Cosmos DB).

## 2. Prerequisites
- .NET SDK version (e.g. .NET 8.0 SDK).
- Any required tools (e.g. Docker Desktop if you run MongoDB in a container).
- Access to local MongoDB or Azure Cosmos DB (depending on environment).

## 3. Getting Started (Local Development)
1. Go to the backend folder:
   ```bash
   cd backend
   ```
2. Restore dependencies:
   ```bash
   dotnet restore
   ```
3. Run the API:
   ```bash
   dotnet run
   ```
4. Default URL (example, adjust to your project):
   - `https://localhost:5001` or `http://localhost:5000`.

## 4. Configuration & Environment
- Config files:
  - `appsettings.json` – default configuration.
  - `appsettings.Development.json` – local development settings.
- Important settings (no real values, only names):
  - Connection string for MongoDB / Cosmos DB.
  - JWT / auth settings (Authority, Audience, etc.).
- How to override with environment variables when running in Azure.

## 5. Database
- Database:
  - Local development and test: **MongoDB Atlas** cluster.
  - Cloud environment: the same MongoDB Atlas cluster (or a separate production cluster if configured).
- Connection string configuration:
  - Locally: stored in `appsettings.Development.json` (not committed with real secrets).
  - In Azure: stored securely in **Azure Key Vault** and referenced from **App Service application settings** (no secrets in source control or README).

## 6. Git Workflow for Backend
- Main integration branch is **`Dev`**.
- Backend feature branches are created from latest `Dev`:
  ```bash
  git checkout Dev
  git pull origin Dev
  git checkout -b feature/backend-xyz
  ```
- Open a Pull Request from `feature/backend-xyz` to **`Dev`**.

## 7. Build & CI
- Local build command:
  ```bash
  dotnet build
  ```
- Mention that the CI pipeline runs:
  - `dotnet restore`
  - `dotnet build`
  - (optionally) `dotnet test`
- Briefly explain that build must pass before PR to `Dev` can be completed.

## 8. API Overview (Optional Skeleton)
- Example endpoints:
  - `GET /api/...` – description.
  - `POST /api/...` – description.
- Link to more detailed API documentation if you have it (Swagger, etc.).

## 9. Project Structure
Briefly describe main folders:
- `Controllers/` – API controllers.
- `Models/` – data models / DTOs.
- `Services/` – business logic.
- `Repositories/` – data access layer.
