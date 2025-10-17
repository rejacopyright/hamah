# AI Coding Assistant Instructions

This document provides key context for AI agents working with this TanStack React codebase.

## Project Architecture

- Modern React application built with Vite, TypeScript, and TanStack libraries
- Key architectural components:
  - Routing: TanStack Router (`src/routes/`) with file-based routing
  - State Management: TanStack Query for server state (`src/integrations/tanstack-query/`)
  - UI: Tailwind CSS with Shadcn components
  - Testing: Vitest with React Testing Library

## Development Workflow

```bash
# Start development server
npm run dev  # Runs on port 3000

# Build for production
npm run build  # Runs Vite build + TypeScript check

# Testing
npm run test  # Runs Vitest tests

# Code Quality
npm run check  # Runs Prettier + ESLint fixes
```

## Key Patterns & Conventions

1. **Routing**:
   - File-based routing under `src/routes/`
   - Root layout in `__root.tsx` provides app shell and devtools setup
   - Route context includes QueryClient for data fetching

2. **Data Fetching**:
   - Use TanStack Query hooks for all API calls
   - Query providers configured in `src/integrations/tanstack-query/root-provider.tsx`

3. **Components**:
   - Use Shadcn components via `pnpx shadcn@latest add [component]`
   - Custom components in `src/components/`
   - Follow Tailwind CSS utility-first approach

4. **Developer Tools**:
   - TanStack devtools panel available in development
   - ESLint configured with `@tanstack/eslint-config`
   - Prettier for code formatting

## File Structure Highlights

```
src/
  components/     # Reusable UI components
  integrations/   # Third-party integrations (TanStack Query, etc)
  lib/           # Shared utilities
  routes/        # File-based routing structure
```

## Common Tasks

- Adding new routes: Create file in `src/routes/` following TanStack Router patterns
- Adding UI components: Install via Shadcn CLI and customize in `components/`
- Testing: Co-locate test files with implementation using `.test.tsx` suffix
