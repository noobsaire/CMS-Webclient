# Project Context: AI-Powered Website Generator Platform

## Overview

This project is a **Multi-site AI Website Generator Platform** designed for agencies to create and manage client websites efficiently. It leverages **AI** (OpenAI) for content, layout, and image generation, orchestrated through a centralized **Admin Dashboard**.

**Key Technologies:**
*   **Framework:** [Nuxt.js](https://nuxt.com/) (Vue 3)
*   **CMS:** [Directus](https://directus.io/) (Headless CMS)
*   **Database:** PostgreSQL
*   **Cache:** Redis
*   **Monorepo Management:** [Turborepo](https://turbo.build/) & [pnpm](https://pnpm.io/)
*   **Infrastructure:** Docker & Nginx

## Architecture

The project follows a Monorepo structure:

*   **`apps/`**:
    *   `admin-dashboard`: The central control panel for agencies (Nuxt 3).
    *   `client-template`: The base template for generated client sites (Nuxt 3).
*   **`packages/`**:
    *   `@ai-generator/ui`: Shared Vue 3 component library.
    *   `@ai-generator/directus-client`: Type-safe wrapper for the Directus SDK.
    *   `@ai-generator/ai-services`: Logic for interacting with AI providers (OpenAI).
    *   `@ai-generator/config`: Shared configurations (ESLint, TypeScript, Tailwind).
    *   `@ai-generator/utils`: Common utility functions.
*   **`infrastructure/`**: Docker Compose and Nginx configurations for local development and deployment.
*   **`directus/`**: Directus specific configurations, extensions, and schema snapshots.

## Building and Running

### Prerequisites
*   Node.js (LTS)
*   pnpm
*   Docker & Docker Compose

### Commands

| Action | Command | Description |
| :--- | :--- | :--- |
| **Install Dependencies** | `pnpm install` | Installs dependencies for all workspaces. |
| **Start Dev Server** | `pnpm dev` | Runs `turbo run dev` to start all apps in development mode. |
| **Build Production** | `pnpm build` | Runs `turbo run build` to build all apps and packages. |
| **Lint Code** | `pnpm lint` | Runs linting across the monorepo. |
| **Run Tests** | `pnpm test` | Runs the test suite. |
| **Clean Project** | `pnpm clean` | Removes `node_modules` and build artifacts. |

### Local Infrastructure (Docker)

To start the backend services (Directus, PostgreSQL, Redis, Nginx):

1.  Navigate to the docker directory:
    ```bash
    cd infrastructure/docker
    ```
2.  Start the services:
    ```bash
    docker compose up -d
    ```
    *   **Directus Admin:** `http://localhost:8055`
    *   **Admin Dashboard:** `http://localhost:3000` (when running `pnpm dev` in `apps/admin-dashboard`)

## Development Conventions

*   **TypeScript:** The project is strictly typed. All packages and apps share a base TypeScript configuration.
*   **Code Style:** Enforced via **ESLint** and **Prettier**.
*   **Git Hooks:** **Husky** and **lint-staged** ensure code quality on commit.
*   **Directus Schema:** The database schema is version controlled in `directus/schema.yaml`.
*   **Workspaces:** Use `pnpm` workspaces for dependency management. referencing internal packages via their `@ai-generator/*` names.

## Key Configuration Files

*   `project.md`: Comprehensive project documentation and plan.
*   `pnpm-workspace.yaml`: Defines the monorepo workspace structure.
*   `turbo.json`: Configures the build pipeline and task dependencies.
*   `infrastructure/docker/docker-compose.yml`: Defines the local development stack.
*   `docs/DEVELOPMENT.md`: Detailed guide for setting up the local development environment.
