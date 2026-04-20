# Sportson Frontend (React + TypeScript + Vite)

This is the **frontend SPA** for the Sportson sports e‑commerce platform.  
It is built with **React + TypeScript + Vite** and talks to the **.NET 10 Web API** backend.

The frontend is responsible for:

- Rendering the user interface (landing page, news, navigation, etc.)
- Calling the backend API for data (e.g. news, products, user info)
- Handling client-side routing and state
- Integrating environment-based configuration (different API URLs per environment)

---

## 1. Tech Stack

- **Framework:** React
- **Language:** TypeScript
- **Bundler / Dev server:** Vite
- **Styling:** CSS (App.css / index.css)  
- **Linting:** ESLint (see `eslint.config.js`)

---

## 2. Project Structure

Simplified structure of the frontend app:

```text
sportson-intranet/
  src/
    assets/          # Static assets (images, icons, etc.)
    components/
      Header/        # Top navigation / branding
      LandingPage/   # Landing / home page
      loginpage/     # Login view (if used)
      News/          # News list
      NewsCard/      # Card component for individual news items
      NewsDetailView/# Detailed view for a single news item
      NewsView/      # News page container
      SideMenu/      # Side navigation
    interfaces/      # TypeScript interfaces / DTOs
    utils/           # Shared utility functions
    App.tsx          # Root React component
    main.tsx         # Application entry point (creates React root)
    App.css          # Component-level styles
    index.css        # Global styles
  index.html         # Vite HTML entry file
  package.json       # Frontend dependencies and scripts
  vite.config.ts     # Vite configuration
  tsconfig*.json     # TypeScript configuration files
  .env.example       # Example frontend environment variables
  README.md          # This file
```

> Note: Folder names like `LandingPage`, `News`, `SideMenu` can be updated as the app grows; update this section accordingly when new major components are added.

---

## 3. Prerequisites

- **Node.js**: v20+  
- **Package manager**: `npm` (or `pnpm` / `yarn` if you prefer and update scripts accordingly)
- A running instance of the **backend API** (local or Azure), so the frontend can call it.

---

## 4. Getting Started (Local Development)

1. From the repository root, go to the frontend app:

   ```bash
   cd frontend/sportson-intranet
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables (see Section 5).

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open the app in your browser (Vite default):

   - http://localhost:5173

---

## 5. Environment Variables(.env for local frontend)

The frontend needs to know where the backend API is running (and optional auth settings).

Vite requires all environment variables used in the client code to be prefixed with `VITE_`.

1. Copy the example env file:

   ```bash
   cp .env.example .env.local
   ```

2. Update the values in `.env.local` to match your local backend and auth configuration.

Example:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_AUTH_AUTHORITY=https://your-auth-authority.example.com
VITE_AUTH_CLIENT_ID=your-client-id
```

Notes:

- For local development, `VITE_API_BASE_URL` should point to your local backend URL.
- In Azure, `VITE_API_BASE_URL` should point to the deployed backend URL, e.g.:

  ```env
  VITE_API_BASE_URL=https://<backend-app>.azurewebsites.net/api
  ```

- `.env.local` is ignored by Git (see `.gitignore`) and **must not** be committed.

---

## 6. Git Workflow

The frontend follows the same **task-based Git workflow** as the rest of the project.

Example (frontend feature):

```bash
git checkout Dev
git pull origin Dev
git checkout -b task-23-frontend-layout-update
```

For full details (branch naming, PR rules, CI), see the root `README.md` (Section 4: Git Workflow).

---

## 7. Scripts

Common npm scripts (see `package.json` for the full list):

- **Start dev server:**

  ```bash
  npm run dev
  ```

- **Build for production:**

  ```bash
  npm run build
  ```

  This generates the production build into the `dist/` folder. CI/CD uses this command to build the frontend before deploying to Azure App Service.

- **Preview production build (optional):**

  ```bash
  npm run preview
  ```

- **Lint (if configured):**

  ```bash
  npm run lint
  ```

---

## 8. Testing (Optional)

If you add frontend tests (Jest / Vitest / React Testing Library), document them here, for example:

```bash
npm test
# or
npm run test
```

Update this section once tests are in place and integrated into the CI pipeline.

---

## 9. Notes

- This frontend is designed to work together with the **Sportson backend** and the **Playwright E2E tests** described in the root `README.md`.
- For overall architecture, CI/CD, and testing strategy, see the **root README**.