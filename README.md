# Foundry React Vite Starter

A starter project built with React, TypeScript, and Vite.

## Starter Commands

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## Dev Commands

```bash
npm run dev      # start local dev server
npm run build    # type-check and build production bundle
npm run preview  # preview production build locally
npm run lint     # run ESLint
```

## Pages

Main route pages live in `src/pages/` and are registered in `src/App.tsx`.

- `index.tsx`: home page
- `tabs.tsx`: tabs examples with content and empty states
- `list.tsx`: list/grid view (AG Grid example)
- `dialogs.tsx`: dialog examples
- `filters.tsx`: filter controls examples

## Components

Reusable UI components live in `src/components/`.

- `Layout.tsx`: main shell (header, sidebar, content area)
- `Header.tsx`: top navigation bar
- `SidebarNav.tsx`: left navigation items
- `PageHeader.tsx`: page title + description header section
- `Drawer.tsx`: reusable drawer primitive
- `header-nav/SettingsDrawer.tsx`: settings drawer mounted from app shell
- `EmptyState.tsx`: empty/loading state block
- `Shimmer.tsx`: shimmer loading utility
- `SingleSelect.tsx`: single select dropdown
- `MultiSelect.tsx`: multi select dropdown

## Stack

- React + TypeScript + Vite
- Radix Themes
- Tailwind CSS
- Zustand
- React Router
- React Toastify
