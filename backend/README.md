# Backend

## **1. Overview**  
- Short description of the backend API.  
- Main responsibilities (business logic, data access, authentication, etc.).  
- Tech stack (e.g. **.NET 8 Web API**, **C#**, **MongoDB Atlas** / Azure Cosmos DB).  

***

## **2. Prerequisites**  
- **.NET SDK** version (e.g. .NET 8.0 SDK).  
- Access to the shared **MongoDB Atlas** cluster (connection string).  

***

## **3. Getting Started (Local Development)**  

1. Go to the backend folder:  
   ```bash
   cd backend
   ```  

2. Restore dependencies:  
   ```bash
   dotnet restore
   ```  

3. Configure the MongoDB Atlas connection string for local development (see section **4. Configuration & Environment**).  

4. Run the API:  
   ```bash
   dotnet run
   ```  

5. Default URL (example, adjust to your project):  
   - `https://localhost:5001` or `http://localhost:5000`.  

***

## **4. Configuration & Environment**

- **Config files**:
  - `appsettings.json` – default configuration.
  - `appsettings.Development.json` – local development settings.
  - `.env.example` – example environment variable keys for local backend setup.

- **Important settings** (names only, no real values):
  - `MongoDb:ConnectionString` – MongoDB Atlas connection string.
  - `MongoDb:DatabaseName` – database name.
  - JWT / auth settings (Authority, Audience, etc., if used).

- **Local development**:
  - Use `appsettings.Development.json` or local environment variables to store the Atlas connection string and other secrets.
  - The repository includes a `.env.example` file that shows the required backend configuration keys.
  - Real local values must not be committed to source control.

- **Azure environment**:
  - Secrets are stored in **Azure Key Vault** and exposed via **App Service application settings**.
  - No real secrets are stored in source control or in this README.

## **5. Database**  

- **Database**:  
  - Development and test use a shared **MongoDB Atlas** cluster.  
  - Production can use the same cluster or a separate production cluster if configured.  

- **Connection string configuration**:  
  - **Local**: configured via `appsettings.Development.json` (or environment variables).  
  - **Azure**: stored securely in **Key Vault** and injected through App Service configuration.  

***

## **6. Git Workflow for Backend**  

- Main integration branch is **`Dev`**.  
- Backend work is done on **task-based branches** created from the latest `Dev`, for example:  
  ```bash
  git checkout Dev
  git pull origin Dev
  git checkout -b task67-backend-ci-readme
  ```  
- Open a Pull Request from `task67-backend-ci-readme` to **`Dev`** in Azure DevOps.  

***

## **7. Build & CI**  

- **Local build**:  
  ```bash
  dotnet build
  ```  

- **CI pipeline (Azure DevOps)** – for backend:  
  - `dotnet restore`  
  - `dotnet build --configuration Release`  
  - `dotnet test --configuration Release` (if tests are configured)  

- A backend PR into `Dev` should only be completed when the CI pipeline has succeeded.  

***

## **8. API Overview & Health / Swagger**  

- Example endpoints (to be filled in for your project):  
  - `GET /api/...` – description.  
  - `POST /api/...` – description.  

- **Health check endpoint** (for connectivity checks):  
  - Example: `GET /health` or similar.  
  - Expected result: `200 OK` and a simple JSON payload (describe your actual behavior).  

- **Swagger / API documentation** (if enabled):  
  - When the backend is running locally, open the Swagger UI at e.g. `https://localhost:5001/swagger`.  
  - Use this page to explore and test the available API endpoints.  

***

## **9. Project Structure**  

Briefly describe main folders:  

- `Controllers/` – API controllers.  
- `Models/` – data models / DTOs.  
- `Services/` – business logic.  
- `Repositories/` – data access layer.
