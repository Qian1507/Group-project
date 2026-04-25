# 🚀 Sportson – Sports E‑Commerce Platform on Azure

Sportson is a fullstack, cloud‑native sports e‑commerce platform built with a DevOps‑first approach using React, .NET 10, MongoDB Atlas, and Azure CI/CD pipelines.

---

## 1. Overview

Sportson is a **sports e‑commerce web application** for browsing and buying sporting goods, implemented as a cloud‑native fullstack system with a DevOps‑first approach.  
It consists of a **React + TypeScript** frontend, a **.NET 10 Web API** backend, and a **MongoDB Atlas** cloud database, all deployed on **Azure App Service** and automated through **Azure DevOps CI/CD pipelines**.

The system showcases:

- Git-based workflows with **protected branches** and **task-based feature branches**
- **Continuous Integration & Continuous Deployment (CI/CD)**
- **Cloud-native hosting** using Azure PaaS
- **Traceable development** via Azure Boards work items

### 1.1 Architecture Overview (Runtime)

```text
User
  ↓
Frontend (React + Vite SPA)
  ↓
Backend (.NET 10 Web API)
  ↓
MongoDB Atlas (cloud database)
```

- Users interact with the React SPA.
- The frontend calls the .NET 10 Web API.
- The API reads/writes data in MongoDB Atlas.

### 1.2 Deployment Flow (DevOps)

```text
Developer
  ↓
Azure Repos (Git)
  ↓
Azure Pipelines (CI/CD)
  ↓
Azure App Service (frontend + backend)
  ↓
MongoDB Atlas (Azure region)
```

- Code is pushed to **Azure Repos**.  
- **Azure Pipelines** builds, tests, and deploys the application.  
- Frontend and backend run on **Azure App Service**.  
- Backend connects securely to **MongoDB Atlas** using environment-based connection strings.

For detailed infrastructure, see Section 8.

---

## 2. Tech Stack

### Frontend

- React  
- TypeScript  
- Vite  
- Node.js  

### Backend

- .NET 10 Web API  
- C#  
- ASP.NET Core  

### Database

- MongoDB Atlas (cloud-hosted NoSQL database)

### DevOps & Cloud

- Azure App Service  
- Azure Pipelines  
- Azure Repos  
- Azure Boards  
- (Optional) Azure Key Vault  

---

## 3. Repository Structure

This project follows a **monorepo** structure:

```text
/frontend    # React + TypeScript SPA
/backend     # .NET 10 Web API
/playwright  # Playwright end-to-end (E2E) test project
```

- See [`frontend/README.md`](frontend/README.md) for frontend details and local setup.  
- See [`backend/README.md`](backend/README.md) for backend setup and API documentation.  
- See [`playwright/README.md`](playwright/README.md) for Playwright end-to-end (E2E) tests, structure, and how to run the tests locally.

---

## 4. Git Workflow

We follow a **task-based feature branch workflow** aligned with Azure DevOps.

### 4.1 Main Branches

- `main` → Production-ready (protected, no direct commits)  
- `Dev` → Integration branch (protected, no direct commits)  

### 4.2 Task Branch Naming

All development work is done in **task branches** linked to Azure Boards work items:

- Pattern: `task-<id>-<short-description>`  
- Examples:
  - `task-45-backend-ci`
  - `task-12-update-layout`

### 4.3 Workflow

```bash
# 1. Start from latest Dev
git checkout Dev
git pull origin Dev

# 2. Create feature/task branch
git checkout -b task-45-backend-ci

# 3. Push branch
git push -u origin task-45-backend-ci
```

### 4.4 Pull Requests

- All changes are merged via **PR → Dev**  
- PR must be **linked to an Azure Boards work item**  
- CI pipeline must pass  
- At least **one reviewer approval** required

---

## 5. Quick Start (Local Development)

1. **Backend**

   ```bash
   cd backend
   dotnet restore
   dotnet run
   ```

2. **Frontend**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **End-to-end tests (optional)**

   ```bash
   cd playwright
   npm install
   npx playwright install
   npx playwright test
   ```

For more detailed setup instructions, see `frontend/README.md`, `backend/README.md`, and `playwright/README.md`.

---

## 6. Local Development Setup (Details)

### 6.1 Prerequisites

- Git  
- Node.js v20+  
- .NET SDK 10+  

### 6.2 Clone Repository

```bash
git clone <repo-url>
cd <repo-folder>
```

### 6.3 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Environment variables:

- The repo provides `frontend/.env.example`.  
- Each developer should copy it to a local file (ignored by Git), for example:

  ```bash
  cp frontend/.env.example frontend/.env.local
  ```

- Then fill in the required values (e.g. `VITE_API_BASE_URL`).  
- Vite will load `.env` / `.env.local` files, and variables must be prefixed with `VITE_`.

### 6.4 Backend Setup

```bash
cd backend
dotnet restore
dotnet run
```

### 6.5 Database (Development)

- Uses a **shared MongoDB Atlas cluster** for development and testing (no local MongoDB required).  
- Local configuration:

  **Backend:**

  - `appsettings.Development.json`, or  
  - local environment variables

  **Frontend:**

  - `.env.local` (or `.env`), created from `.env.example`

- ⚠️ Never commit secrets — ensure sensitive files are excluded via `.gitignore`.

---

## 7. CI/CD Pipelines

### 7.1 Continuous Integration (CI)

- **Triggered on** PR → `Dev`  

**Frontend CI:**

- Install dependencies  
- (Optional) lint checks  
- `npm run build`  

**Backend CI:**

- `dotnet restore`  
- `dotnet build --configuration Release`  
- `dotnet test` (if applicable)  

This enforces that every change to `Dev` is validated by CI before merge.

### 7.2 Continuous Deployment (CD)

- **Triggered on** merge → `main`  

**Steps:**

1. Build frontend & backend  
2. Package artifacts (e.g., `.zip` publish outputs)  
3. Deploy to Azure App Service (frontend & backend)  

### 7.3 Branch Policies

- PR required for `Dev` and `main`  
- CI must pass (build validation)  
- Reviewer approval required  

---

## 8. Azure Resources

This project is designed to run fully in the cloud using Azure PaaS + MongoDB Atlas.

### 8.1 Core Resources

- **Azure App Service – Frontend**
  - Hosts the React + Vite SPA.
  - Receives HTTP(S) traffic from end users.
- **Azure App Service – Backend API**
  - Hosts the .NET 10 Web API.
  - Exposes `/api/...` endpoints to the frontend and external clients.
- **MongoDB Atlas (Cloud Database)**
  - Primary data store for products, users, and domain data.
  - Runs in an Azure region, fully managed by MongoDB Atlas.
- **Azure DevOps**
  - **Azure Repos** – Git repository for source code.
  - **Azure Pipelines** – CI/CD for build, test, and deployment.
  - **Azure Boards** – Work tracking (tasks, user stories, bugs).
- **Azure Key Vault** (optional / recommended)
  - Stores secrets such as connection strings and API keys.
  - Accessed from Azure App Service using **Managed Identity** (no client secrets in code).
  - Values are exposed to the application via App Service application settings / environment variables.

### 8.2 Environments

Typical environment setup:

- **Dev/Test**
  - App Service instances for frontend and backend.
  - Shared MongoDB Atlas cluster for development and testing.
- **Production (planned / future)**
  - Separate App Service instances.
  - Dedicated MongoDB Atlas cluster or separate project.
  - Stricter access control and monitoring.

---

## 9. Configuration & Secrets

### 9.1 Application Configuration

- **Frontend**
  - Configuration via `.env` / `.env.local` files (Vite).
  - Example: `VITE_API_BASE_URL` for the backend API URL.
- **Backend**
  - Configuration via `appsettings.json`, `appsettings.Development.json`, and environment variables.
  - MongoDB settings:
    - `MongoDb:ConnectionString`
    - `MongoDb:DatabaseName`
  - Auth / JWT settings (if configured): Authority, Audience, etc.

### 9.2 Secrets Management

- **Local development**
  - Secrets stored in:
    - `appsettings.Development.json` (local only), or
    - user secrets / environment variables.
  - `.env` / secret config files are ignored by Git (see `.gitignore`).

- **Azure environment**
  - Secrets (e.g. MongoDB Atlas connection string) are stored in **Azure Key Vault** or App Service application settings.
  - We utilize **Managed Identity** to securely connect Azure App Service to Azure Key Vault, so no client secrets or keys are stored in the codebase.
  - App Service reads these values as environment variables at runtime.
  - No real secrets are stored in source control or in any README.

### 9.3 Future Improvements (Security & Networking)

- Integrate **Azure Service Connector** for a more native connection from App Service to MongoDB Atlas.
- Use **private endpoints / VNet integration / Private Link** to keep traffic between App Service and Atlas inside Azure virtual networks.
- Goal: improve **security**, **latency**, and **network isolation** for production workloads. 

---

## 10. Testing, Smoke Checks & Monitoring

### 10.1 Live URLs

| Environment | Frontend URL                                   | Backend API URL                                        |
|------------|-----------------------------------------------|--------------------------------------------------------|
| Dev/Test   | https://\<frontend-app\>.azurewebsites.net      | https://\<backend-app\>.azurewebsites.net/api          |
| Production | https://\<prod-frontend\>.azurewebsites.net (TBD) | https://\<prod-backend\>.azurewebsites.net/api (TBD)   |

_Update the actual hostnames when the environments are provisioned._

### 10.2 Smoke Test Checklist

Basic smoke tests to verify that the deployed environment is healthy:

- Frontend loads correctly (no major UI / console errors).  
- API responds successfully (basic read / list endpoint).  
- Data is fetched from MongoDB Atlas end-to-end.  
- Health endpoint works: `GET /health` returns expected status.

These checks can be run manually after each deployment or automated as part of the pipeline.

### 10.3 Monitoring

- Azure App Service **Log Stream** for real-time logs.  
- App Service diagnostics & metrics (HTTP errors, response time, CPU, memory, etc.).  
- (Optional) **Application Insights**:
  - Requests, failures, dependencies  
  - Dashboards & alerts for key metrics (availability, latency, error rate)

Monitoring is used to detect regressions after deployments and to support troubleshooting.

### 10.4 Testing Strategy

Overall testing approach for the system:

- **Unit tests**
  - Validate backend business logic and services.
  - Run with `dotnet test` as part of the CI pipeline.
  - Frontend unit tests (if configured) are executed via corresponding npm scripts.

- **Integration tests**
  - (Optional / roadmap) API + MongoDB interactions.
  - Focus on repository / data access and API-level behavior against the real database.

- **End-to-end (E2E) tests – Playwright**
  - The `playwright/` folder contains a dedicated Playwright E2E test project.
  - E2E tests cover critical user flows such as:
    - login and authentication
    - main navigation (e.g. side menu, dashboard)
    - key business pages (admin / employee / partner views)
  - See [`playwright/README.md`](playwright/README.md) for:
    - folder structure (`fixtures`, `pages`, `specs`, `testData`)
    - how to configure environment variables (e.g. `BASE_URL` via `.env` / `.env.example`)
    - commands to run tests locally (`npx playwright test`, etc.).

- **On PR (CI checks)**
  - Build frontend and backend.
  - Run backend unit tests (`dotnet test`).
  - Optionally run a small set of Playwright smoke tests for critical flows.

- **Regression tests**
  - Full E2E suites can be run on demand or scheduled (e.g. nightly) as the test suite grows.

This strategy follows a test pyramid approach: unit tests at the base, integration tests in the middle, and a focused set of E2E tests at the top for critical end-to-end behavior.

---

## 11. Roles & Responsibilities

**Dev Team**

- Implement frontend & backend features  
- Follow Git workflow and code review practices  
- Maintain unit/integration tests  

**QA / Test Team**

- Define test cases  
- Execute manual & automated tests (including Playwright E2E)  
- Validate smoke tests after deployments  

**DevOps / Cloud Engineer**

- Maintain CI/CD pipelines  
- Manage Azure infrastructure (App Service, Key Vault, Atlas integration, etc.)  
- Handle deployments & monitoring  
- Maintain documentation and branch policies  

---
## 12. Project Evidence / Screenshots

Screenshots are provided as visual evidence of the implemented features, CI/CD setup, and Azure deployment. They can be used in project reports, presentations, or portfolio documentation.

> Note: Replace the example image paths with real screenshots stored under `docs/` or a similar folder.

- **Home / Landing Page**
  - `docs/screenshots/home.png`

- **Product Listing / Search**
  - `docs/screenshots/product-list.png`

- **Product Details & Cart**
  - `docs/screenshots/product-details.png`
  - `docs/screenshots/cart.png`

- **Admin / Backoffice View** (if available)
  - `docs/screenshots/admin-dashboard.png`

- **CI/CD Pipeline Run (Azure DevOps)**
  - `docs/screenshots/azure-pipelines-run.png`

- **Deployed App in Azure Portal**
  - `docs/screenshots/azure-app-service.png`
