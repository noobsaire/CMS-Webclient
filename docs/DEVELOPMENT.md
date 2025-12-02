# Local Development Workflow

This document outlines the steps to set up and run the AI-Powered Website Generator project locally.

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js**: v18.x or later (LTS recommended)
*   **pnpm**: v8.x or later (package manager)
    ```bash
    npm install -g pnpm
    ```
*   **Docker & Docker Compose**: For running Directus, PostgreSQL, and Redis locally (if not using a remote VPS).

## 1. Project Setup

1.  **Clone the Repository (if applicable)**:
    ```bash
    git clone <repository-url>
    cd ai-website-generator
    ```
    *(Note: If you're reading this, you likely already have the project structure)*

2.  **Install Dependencies**:
    Navigate to the root of the monorepo and install all dependencies:
    ```bash
    pnpm install
    ```
    This command will install all root dependencies and link the workspaces.

## 2. Running Local Services (Directus, PostgreSQL, Redis)

If you are developing locally and not connecting to a remote VPS, you can use Docker Compose to run the necessary services.

1.  **Navigate to the `infrastructure/docker` directory**:
    ```bash
    cd infrastructure/docker
    ```

2.  **Start the services**:
    ```bash
    docker compose up -d
    ```
    This will start PostgreSQL, Redis, and Directus containers in the background.

3.  **Access Directus**:
    Once Directus is running, you can access its admin interface, typically at `http://localhost:8055`.
    You will need to set up the admin user and configure the schema as per the project plan.

## 3. Running Applications

The monorepo contains several applications and packages. You can run them individually or use Turborepo to orchestrate them.

### Admin Dashboard

The main interface for managing sites and AI generation.

1.  **Navigate to the `apps/admin-dashboard` directory**:
    ```bash
    cd apps/admin-dashboard
    ```

2.  **Start the development server**:
    ```bash
    pnpm dev
    ```
    The admin dashboard will typically be available at `http://localhost:3000`.

### Client Template

A reusable template for client websites.

1.  **Navigate to the `apps/client-template` directory**:
    ```bash
    cd apps/client-template
    ```

2.  **Start the development server**:
    ```bash
    pnpm dev
    ```
    The client template will typically be available at `http://localhost:3001` (or another available port).

## 4. Building the Project

To build all applications and packages in the monorepo for production:

```bash
pnpm run build
```
This command leverages Turborepo to build all projects in the correct order.

## 5. Linting and Testing

To run linting checks across all projects:
```bash
pnpm run lint
```

To run tests across all projects:
```bash
pnpm run test
```

## 6. VS Code Setup

It is highly recommended to use VS Code for development. The repository includes recommended extensions and workspace settings.

*   **Install Recommended Extensions**: When you open the workspace, VS Code should prompt you to install recommended extensions. If not, go to the Extensions view (Ctrl+Shift+X), search for `@recommended` and install them.
*   **Workspace Settings**: The `.vscode/settings.json` file contains configurations for ESLint, Prettier, and TypeScript to ensure a consistent development experience.

## 7. Troubleshooting

*   **"turbo: command not found"**: Ensure you run `pnpm install` at the root of the monorepo. If the issue persists, try `pnpm exec turbo <command>`.
*   **Dependency Issues**: If you encounter issues with dependencies, try cleaning the `node_modules` and re-installing:
    ```bash
    pnpm run clean
    pnpm install
    ```
*   **TypeScript Errors**: Ensure your VS Code is using the workspace TypeScript version. Check `typescript.tsdk` in your VS Code settings.

---
**This document is a living guide. Please update it as the development workflow evolves.**
