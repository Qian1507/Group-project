# 🚀 Sportson – Sports E‑Commerce Platform on Azure

Sportson is a fullstack web shop for sporting goods, built with a DevOps‑first approach (React + .NET 8 + MongoDB Atlas) and deployed to Azure with automated CI/CD.
---

## 1. Overview

Sportson is a **sports e‑commerce web application** for browsing and buying sporting goods, implemented as a cloud‑native fullstack system with a DevOps‑first approach.  
This project demonstrates a **cloud-native fullstack architecture** integrating modern CI/CD practices and Azure-based deployment.  
It provides a scalable web platform with a **React + TypeScript frontend**, a **.NET 8 Web API backend**, and a **MongoDB Atlas** cloud database, deployed on **Azure App Service** with automated CI/CD pipelines via **Azure DevOps**

The system showcases:

- Git-based workflows with **protected branches** and **task-based feature branches**
- **Continuous Integration & Continuous Deployment (CI/CD)**
- **Cloud-native hosting** using Azure PaaS
- **Traceable development** via Azure Boards work items

---

## 2. Tech Stack

### Frontend

- React  
- TypeScript  
- Vite  
- Node.js  

### Backend

- .NET 8 Web API  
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
/backend     # .NET 8 Web API
/playwright  # Playwright end-to-end (E2E) test project
```

- See [`frontend/README.md`](frontend/README.md) for frontend details and local setup.  
- See [`backend/README.md`](backend/README.md) for backend setup and API documentation.  
- The `playwright/` folder contains a dedicated E2E test project that exercises the system end-to-end against the running frontend/backend.

---

## 4. Git Workflow

We follow a **strict task-based feature branch workflow** aligned with Azure DevOps best practices.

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

### 4.4 Pull Request Rules

- All changes must go through **PR → Dev**  
- PR must be **linked to an Azure Boards work item**
- CI pipeline must pass  
- At least **one reviewer approval** required  

---

## 5. Local Development Setup

### 5.1 Prerequisites

- Git  
- Node.js v20+  
- .NET SDK 8+  

### 5.2 Clone Repository

```bash
git clone <repo-url>
cd <repo-folder>
```

### 5.3 Frontend Setup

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

### 5.4 Backend Setup

```bash
cd backend
dotnet restore
dotnet run
```

### 5.5 Database (Development)

- Uses a **shared MongoDB Atlas cluster** for development and testing (no local MongoDB required). 
- Local configuration:

  **Backend:**

  - `appsettings.Development.json`, or  
  - local environment variables

  **Frontend:**

  - `.env.local` (or `.env`), created from `.env.example`

- ⚠️ Never commit secrets — ensure sensitive files are excluded via `.gitignore`.

---

## 6. CI/CD Pipelines

### 6.1 Continuous Integration (CI)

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

### 6.2 Continuous Deployment (CD)

- **Triggered on** merge → `main`  

**Steps:**

1. Build frontend & backend  
2. Package artifacts (e.g., `.zip` publish outputs)  
3. Deploy to Azure App Service (frontend & backend) 

### 6.3 Branch Policies

- PR required for `Dev` and `main`  
- CI must pass (build validation)  
- Reviewer approval required

---

## 7. Cloud Architecture (Azure)

### 7.1 Architecture Description

- Developers push code to **Azure Repos**  
- **Azure Pipelines** runs CI on Pull Requests  
- After merge to `main`, CD pipeline deploys the app  
- Frontend and backend run on **Azure App Service**  
- Backend connects securely to **MongoDB Atlas** as the primary data store

If an architecture diagram is available, it can be placed in e.g.:

- `docs/architecture.png`

### 7.2 MongoDB Atlas on Azure

- MongoDB Atlas runs on **Azure infrastructure**, fully managed by MongoDB Atlas.
- The backend connects using secure connection strings and environment variables.  

**Future improvements (roadmap):**

- Integrate with **Azure Service Connector** for a more native connection from App Service to Atlas
- Use **private endpoints / VNet integration / Private Link** to keep traffic between App Service and Atlas inside Azure virtual networks 
- 👉 Goal: keep traffic inside Azure for better **security**, **performance**, and **network isolation**

---

## 8. Cloud Environment & Configuration

### 8.1 Azure Resources

- Azure App Service (frontend & backend)  
- MongoDB Atlas (database running in an Azure region)  
- Azure Key Vault (secrets)  
- (Optional) Application Insights (monitoring)  

### 8.2 Configuration Management

- Non-sensitive config → **App Service settings**  
- Secrets → **Key Vault** / App Service environment variables 
- ⚠️ No secrets stored in the codebase or README  

---

## 9. Smoke Tests & Monitoring

### 9.1 Live URLs

- Frontend: `https://<frontend-app>.azurewebsites.net`  
- Backend: `https://<backend-app>.azurewebsites.net/api`  

### 9.2 Smoke Test Checklist

- Frontend loads correctly (no major UI / console errors)  
- API responds successfully (basic read / list endpoint)  
- Data is fetched from MongoDB Atlas end-to-end  
- Health endpoint works: `GET /health` returns expected status  

### 9.3 Monitoring

- Azure App Service **Log Stream**  
- App diagnostics & metrics (errors, response time, CPU, etc.)  
- (Optional) Application Insights:
  - Requests, failures, dependencies  
  - Dashboards & alerts for key metrics

---

## 10. Roles & Responsibilities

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