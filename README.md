# 🚀 Sportson – Internal Management Platform on Azure

Sportson is a fullstack, cloud-native internal management platform (intranet) built with a DevOps-first approach using React, .NET 10, MongoDB Atlas, and Azure CI/CD pipelines.

---

## 1. Overview

Sportson is an **internal business management application** for handling sports-related business operations, implemented as a cloud-native fullstack system with a DevOps-first approach.

It consists of a **React + TypeScript** frontend, a **.NET 10 Web API** backend, and a **MongoDB Atlas** cloud database, all deployed on **Azure App Service** and automated through **Azure DevOps CI/CD pipelines**.

### Core Business Areas

- **News (Nyheter)** – Publish and manage news items
- **Campaigns (Kampanjer)** – Create and track promotional campaigns
- **Order Central (OrderCentral)** – Order processing and management
- **Store Service (Butiksservice)** – Store-related operations
- **Suppliers (Leverantörer)** – Supplier information and management
- **Contacts (Kontakter)** – Contact management
- **Support** – Support and helpdesk functionality

### Technical Highlights

- Git-based workflows with **protected branches** and **task-based feature branches**
- **Continuous Integration & Continuous Deployment (CI/CD)**
- **Cloud-native hosting** using Azure PaaS
- **Traceable development** via Azure Boards work items

---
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

**Trigger:** Pull Request to `Dev` or `main`

**Frontend CI:**
- Install dependencies (`npm install`)
- (Optional) Run lint checks
- Build (`npm run build`)

**Backend CI:**
- Restore dependencies (`dotnet restore`)
- Build (`dotnet build --configuration Release`)
- Run tests (`dotnet test`, if applicable)

> `npm install` is currently used instead of `npm ci` because the frontend dependency lockfile still needs cleanup.
> CI ensures that every PR is validated before merge. Build must pass before approval.


---

### 7.2 Continuous Deployment (CD)

**Trigger:** Push/merge to `main` branch

**Steps:**
1. Download latest CI artifacts (from `main` branch build)
2. Deploy frontend to Azure App Service
3. Deploy backend API to Azure App Service
4. (Optional) Run smoke tests to verify deployment

> CD pipeline automatically deploys validated code from `main` to production Azure environment.

---

### 7.3 Branch Policies

- **Pull Request required** for merging into `Dev` and `main`
- **CI build validation** must pass (both frontend and backend)
- **At least one reviewer approval** required before merge
- **No direct commits** to `Dev` or `main` branches

> This enforces code quality and prevents untested changes from reaching production.
---

## 8. Azure Resources

This project runs in the cloud using Azure PaaS together with MongoDB Atlas.

### 8.1 Core Resources

- **Azure App Service – Web Application & API**
  - Hosts the ASP.NET Core application.
  - Serves the React + Vite frontend as static files.
  - Exposes `/api/...` endpoints for application functionality.
  - Receives HTTP(S) traffic from end users.

  > In production, the frontend is bundled into the backend project and deployed together as a single application to Azure App Service.


- **MongoDB Atlas**
  - Primary cloud database for products, users, and domain data.
  - Fully managed by MongoDB Atlas and used by the application running in Azure.

- **Azure DevOps**
  - **Azure Repos** – Git repository for source code.
  - **Azure Pipelines** – CI/CD for build, test, and deployment.
  - **Azure Boards** – Work tracking for tasks, user stories, and bugs.

- **Azure Key Vault**
  - Stores application secrets securely.
  - Accessed from Azure App Service using **Managed Identity**.
  - Secret values are exposed to the application through App Service application settings as Key Vault references.

### 8.2 Secrets in Key Vault

The following secrets are stored in Azure Key Vault:

- **Jira integration**
  - `Jira__ApiToken`
  - `Jira__BaseUrl`
  - `Jira__Email`
  - `Jira__PostUrl`

- **OrderCentral integration**
  - `OrderCentral__ApiToken`
  - `OrderCentral__BaseUrl`

- **Authentication**
  - `Jwt__Key`

- **Database**
  - `MongoDb__ConnectionStringR`
  - `MongoDb__ConnectionStringW`


These values are never committed to source code. They are resolved securely at runtime via App Service and Key Vault integration.
---

## 9. Configuration & Secrets

### 9.1 Application Configuration

- **Frontend**
  - Frontend configuration is handled through Vite environment variables.
  - Example: `VITE_API_BASE_URL`

- **Backend**
  - Backend configuration is handled through:
    - `appsettings.json`
    - `appsettings.Development.json`
    - environment variables
  - In ASP.NET Core, environment variables override values from configuration files when deployed.

### 9.2 Secrets Management

- **Local development**
  - Sensitive values should be stored locally only, for example in:
    - `appsettings.Development.json`
    - user secrets
    - local environment variables
  - Secret files and local overrides must not be committed to source control.

- **Azure deployment**
  - Sensitive values are stored in **Azure Key Vault**.
  - Azure App Service accesses Key Vault using **Managed Identity**.
  - Secret values are referenced through App Service application settings as Key Vault references.
  - These values are loaded by the application at runtime as environment variables.


---

## 10. Testing & Deployment Verification

### 10.1 Live Environments

This project is deployed to multiple Azure App Service instances:

- `https://sportsonproject-apezhqe3gtd3f0dm.westeurope-01.azurewebsites.net`
- `https://sportson-project-ekdahra4a8f3dqag.westeurope-01.azurewebsites.net`
- `https://groupproject.azurewebsites.net`
- `https://<app-name-3>.azurewebsites.net`


> The frontend is served as static files from the same App Service that hosts the backend API.

### 10.2 Smoke Test Checklist

After each deployment, verify:

- Frontend loads without errors
- Application responds correctly
- Data is retrieved successfully from MongoDB Atlas

### 10.3 Testing Strategy

- **Unit tests**
  - Backend: `dotnet test` runs during CI
  - Frontend: (if applicable) `npm test`

- **End-to-End tests (Playwright)**
  - Located in `playwright/` folder
  - Tests critical user flows: login, navigation, main features
  - Run via `npx playwright test`
  - See `playwright/README.md` for configuration and details

- **CI validation**
  - Every PR triggers build and test pipeline
  - Must pass before merge to `Dev`

- **Manual smoke tests**
  - Critical user flows tested after deployment
  - Verify authentication, main navigation, and key features


---

## 11. Roles & Responsibilities

**Dev Team**

- Implement frontend & backend features  
- Follow Git workflow and code review practices  
- Collaborate with QA on test coverage  

**QA / Test Team**

- Write and maintain unit tests
- Define test cases and acceptance criteria
- Execute manual and automated tests (including Playwright E2E tests)
- Validate deployments through smoke tests

**DevOps / Cloud Engineer**

- Maintain CI/CD pipelines in Azure DevOps
- Manage Azure infrastructure (App Service, Key Vault, MongoDB Atlas integration)
- Handle deployments and troubleshooting
- Maintain documentation and enforce branch policies

---
