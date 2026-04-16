# Frontend

## 1. Overview
- Short description of the frontend application.
- Main responsibilities (UI, calls backend API, auth, etc.).
- Tech stack (e.g. React + TypeScript, Vite/CRA, CSS framework).

## 2. Prerequisites
- Node.js version (e.g. 20.x).
- Package manager (npm / yarn / pnpm).
- Any required tools or browser extensions (optional).

## 3. Getting Started (Local Development)
1. Clone the repository and go to the frontend folder:
   ```bash
   git clone <repo-url>
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   # or: yarn install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   # or: npm start / yarn dev (adjust to your script)
   ```
4. Open the app in the browser (e.g. http://localhost:5173).

## 4. Environment Variables
- Create a `.env.local` file in the `frontend` folder.
- Example variables (do NOT put real secrets here):
  ```env
  VITE_API_BASE_URL=http://localhost:5000
  VITE_AUTH_AUTHORITY=...
  VITE_AUTH_CLIENT_ID=...
  ```
- Explain which values should point to **local backend** and which to **Azure backend**.

## 5. Git Workflow for Frontend
- The main integration branch is **`Dev`**.
- All frontend feature branches are created from the latest `Dev`:
  ```bash
  git checkout Dev
  git pull origin Dev
  git checkout -b feature/frontend-xyz
  ```
- Open a Pull Request from `feature/frontend-xyz` to **`Dev`**.

## 6. Build & Production
- Build command:
  ```bash
  npm run build
  ```
- Output folder (e.g. `dist/`).
- Mention that the CI pipeline uses this command and deploys to Azure App Service.

## 7. Testing (Optional)
- How to run unit or integration tests:
  ```bash
  npm test
  # or: npm run test
  ```

## 8. Project Structure
Briefly describe main folders/files, for example:
- `src/` – application source code
- `src/pages/` – page components
- `src/components/` – shared UI components
- `src/services/` – API calls
- `src/styles/` – global styles