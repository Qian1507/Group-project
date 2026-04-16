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

- The repository contains a `.env.example` file in the `frontend` folder with the required keys.
- To create a local configuration file, copy it to `.env.local`:
  ```bash
  cp .env.example .env.local
  ```
- Update the values to match your local backend and authentication configuration, and do not commit `.env.local`.

Example:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_AUTH_AUTHORITY=https://your-auth-authority.example.com
VITE_AUTH_CLIENT_ID=your-client-id
```

- All variables used by Vite must start with the `VITE_` prefix.
- For local development, `VITE_API_BASE_URL` should point to the local backend URL.
- In Azure, it should point to the deployed backend URL.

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