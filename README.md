# Project Name

## 1. Overview  (Task 1 – Project documentation overview)
- Short description of the system (what it does, who it is for).
- Tech stack (Frontend, Backend, Database, Cloud / Azure).

## 2. Repository Structure  (Task 1 – Project documentation structure)
- Brief explanation of `frontend/`, `backend/` and any other important folders.
- Links to [`frontend/README.md`](frontend/README.md) and [`backend/README.md`](backend/README.md).

## 3. Git Workflow  (Task 1 – Git workflow & branching rules)
- Branch strategy: `main`, `Dev`, `feature/*`.
- Rule: All feature branches are created from latest `Dev`.
- Rule: No direct commits to `main`.
- Short example:
  - `git checkout Dev && git pull origin Dev`
  - `git checkout -b feature/xyz`
  - `git push -u origin feature/xyz`
  - Open PR from `feature/xyz` to `Dev` in Azure DevOps.

## 4. Local Development Setup  (Task 2 – Local environment setup)
- High-level steps to run frontend and backend locally.
- Frontend setup: see [`frontend/README.md`](frontend/README.md).
- Backend setup: see [`backend/README.md`](backend/README.md).

### 4.x Database for Development  (Task 3 – Database setup & configuration)
- For development and testing, the application connects to **MongoDB Atlas**.
- Each developer uses the shared Atlas cluster instead of running a local MongoDB instance.
- Connection string is stored in:
  - `appsettings.Development.json` (local backend)
  - App Service configuration / Key Vault (Azure)
- No secrets or connection strings are committed to source control.

## 5. CI/CD Pipelines & Branch Policies  (Task 4–6 – CI/CD & branch policies)
Our DevOps lifecycle is automated using Azure Pipelines.

- **Continuous Integration (CI):**
  - Triggered on PRs to `Dev`.
  - **Frontend CI:** Installs dependencies and runs `npm run build`.
  - **Backend CI:** Runs `dotnet restore` and `dotnet build`.

- **Continuous Deployment (CD):**
  - Triggered **only** on merges to `main`.
  - Compiles the application, creates artifacts, and automatically deploys the `.zip` packages to our Azure App Services.

- **Branch policies on `Dev` & `main`:**
  - Direct pushing is **disabled** – Pull Request required.
  - **Build validation:** CI pipelines must succeed before merging.
  - At least one reviewer must approve.

## 6. Cloud Architecture (Azure)  (Task 7–8 – Cloud architecture & design)
- Short description of architecture:
  - Devs push to Azure Repos.
  - Pipelines build/test.
  - Deploy to Azure App Service.
  - Data stored in MongoDB Atlas (and/or Azure Cosmos DB with Mongo API if used).
- Mention where to find the architecture diagram (if you have one).

## 7. Cloud Environment & Configuration  (Task 9–10 – Azure resources & configuration)
- List of main Azure resources (App Service, MongoDB Atlas / Cosmos DB, Key Vault, etc.).
- How configuration and secrets are managed:
  - App settings in App Service.
  - Secrets in Key Vault (no real values in code or README).

## 8. Smoke Tests & Monitoring  (Task 11–12 – Smoke tests & monitoring)
- URLs of deployed frontend and backend.
- Simple manual smoke test steps (what to click / which API to call).
- Where to see logs and basic metrics in Azure (e.g. App Service logs, Application Insights if used).

## 9. Roles & Responsibilities  (Task 1 – Team roles & collaboration)
- Dev team: application features, frontend & backend logic.
- Test team: test cases, test execution.
- DevOps / Cloud team: Git workflow, CI/CD, Azure resources, documentation.