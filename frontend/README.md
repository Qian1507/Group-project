# Sportson Frontend

## 1. Overview

This is the **frontend SPA** for the Sportson internal management platform.

It is built with **React + TypeScript + Vite** and communicates with the **.NET 10 Web API** backend.

The frontend is responsible for:

- Rendering the user interface
- Displaying business views such as landing page, news, navigation, and related modules
- Calling backend APIs for data
- Handling client-side routing and state
- Supporting environment-based configuration for local development and deployment

> In local development, the frontend runs as a separate Vite application.  
> In production, the frontend is built and integrated into the backend project, then deployed together as a single application to Azure App Service.

---

## 2. Tech Stack

- **Framework:** React
- **Language:** TypeScript
- **Bundler / Dev server:** Vite
- **Styling:** CSS (`App.css`, `index.css`)
- **Linting:** ESLint (`eslint.config.js`)

---

## 3. Project Structure

Simplified structure of the frontend application:

```text
sportson-intranet/
  src/
    assets/              # Static assets
    components/
      Header/            # Top navigation / branding
      LandingPage/       # Landing / home page
      loginpage/         # Login view (if used)
      News/              # News list
      NewsCard/          # Card component for individual news items
      NewsDetailView/    # Detailed view for a single news item
      NewsView/          # News page container
      SideMenu/          # Side navigation
    interfaces/          # TypeScript interfaces / DTOs
    utils/               # Shared utility functions
    App.tsx              # Root React component
    main.tsx             # Application entry point
    App.css              # Component-level styles
    index.css            # Global styles
  index.html             # Vite HTML entry file
  package.json           # Frontend dependencies and scripts
  vite.config.ts         # Vite configuration
  tsconfig*.json         # TypeScript configuration files
  .env.example           # Example environment variables
  README.md              # This file
```

> Update this section when major folders, modules, or component areas change.

---

## 4. Prerequisites

To run the frontend locally, you need:

- **Node.js** 20+
- **npm** (or another package manager used consistently by the team)
- A running instance of the backend API, either locally or in Azure

---

## 5. Getting Started

From the repository root, go to the frontend folder:

```bash
cd frontend/sportson-intranet
```

Install dependencies:

```bash
npm install
```

Copy the example environment file:

```bash
cp .env.example .env.local
```

Update `.env.local` with the required values, then start the development server:

```bash
npm run dev
```

Open the app in your browser:

- `http://localhost:5173`

---

## 6. Environment Variables

The frontend uses Vite environment variables. Variables that should be available in client-side code must use the `VITE_` prefix.
Example:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Notes:

- For local development, `VITE_API_BASE_URL` should point to the local backend API.
- If the backend runs on another port or host, update the value accordingly.
- `.env.local` must be ignored by Git and never committed.
- Do not store secrets in frontend environment files, because Vite-exposed variables are included in the client bundle.

---

## 7. Git Workflow

The frontend follows the same task-based Git workflow as the rest of the project.

Example:

```bash
git checkout Dev
git pull origin Dev
git checkout -b task-23-frontend-layout-update
```

For branch naming, pull request rules, and CI requirements, see the root `README.md`.

---

## 8. Scripts

Common npm scripts:

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

This generates the production build in the `dist/` folder by default.

### Preview production build

```bash
npm run preview
```

### Run linting

```bash
npm run lint
```

---

## 9. Build & Deployment

### Local Development

The frontend runs as a separate Vite application on `http://localhost:5173`.

### Production Deployment

For production, the frontend is built and deployed as follows:

1. The frontend is built using:

   ```bash
   npm run build
   ```

2. The build output is generated in the `dist/` folder.

3. The contents of `dist/` are copied into the backend project's `wwwroot/` folder.

4. The backend serves the frontend as static files from `wwwroot`.

5. The complete application, including backend API and frontend static files, is deployed together to Azure App Service.

> **Note:** The frontend build and copy process is automated in the CI/CD pipeline. Developers do not need to manually copy files.

This means the frontend and backend are hosted together as a single deployed application.

---

## 10. Testing

Frontend-specific tests can be documented here if they are added later.

Examples:

```bash
npm test
```

or

```bash
npm run test
```

Update this section when frontend unit or component tests are added to the project and CI pipeline.

---

## 11. Notes

- This frontend is designed to work together with the Sportson backend.
- End-to-end testing for the complete system is documented in the root `README.md`.
- For overall architecture, CI/CD, Azure hosting, and team workflow, see the root `README.md`.