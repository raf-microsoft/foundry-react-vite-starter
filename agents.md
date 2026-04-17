# Agent Instructions

## Scope

This repository is a **React + TypeScript + Vite** starter app.

- No Next.js API routes in this repo
- No Express backend in this repo
- No server-side routing split is needed here

If backend/API work is requested, treat it as out of scope for this repository unless the user explicitly asks to add backend infrastructure.

## UI Components

Use **Radix Themes** (`@radix-ui/themes`) as the primary component library.

- Prefer Radix primitives (`Button`, `Card`, `Dialog`, `Flex`, `Box`, `Text`, `Heading`, `Badge`, etc.)
- Keep using the existing app-level `<Theme>` provider in [src/App.tsx](src/App.tsx)
- Use Radix props/tokens for spacing, color, and typography before custom styles
- Always use `radius="full"` on non-ghost `<Button>` components

## Layout & Containers

Use Radix layout primitives first:

- Use `<Flex>` for flex layouts
- Use `<Box>` for generic containers
- Prefer Radix layout props (`direction`, `align`, `justify`, `gap`, `p`, `px`, `py`) over custom wrappers
- Only use plain `<div>` when semantic or technical requirements need it

## Styling

Use **Tailwind CSS** for styles not covered by Radix props.

- Prefer Radix props first, Tailwind second
- Avoid adding custom CSS unless needed
- When adding custom classes in stylesheets, prefix with `x-` (for consistency with existing styles like `.x-main`, `.x-border`, `.x-sidebar`)

## Toast Notifications

Use **React Toastify** (`react-toastify`) for notifications.

- Use `toast.success()`, `toast.error()`, `toast.info()`, `toast.warning()`
- Do not add duplicate `ToastContainer`; one is already mounted in [src/App.tsx](src/App.tsx)
- Keep using the default Toastify stylesheet import in [src/main.tsx](src/main.tsx)

## Icons

Use **Tabler Icons** (`@tabler/icons-react`) for all icons.

- Prefer named imports
- Do not introduce other icon libraries

## State Management

Use **Zustand** for shared client-side state.

- Keep stores in `src/lib/store/`
- Keep stores focused and small
- Use `persist` only when state should survive reloads

Current persisted key in this repo:

- `foundry-starter-store`

## Stale Persisted Zustand State

If runtime errors happen due to stale persisted store data after schema changes, do not add compatibility coercion code.

Tell the user to clear local storage key `foundry-starter-store` and reload.

## Routing

Use **React Router** (`react-router-dom`) patterns already present in [src/App.tsx](src/App.tsx).

- Add new pages under `src/pages/`
- Register routes in [src/App.tsx](src/App.tsx)
- Keep route fallback behavior consistent with existing `<Route path="*" element={<Navigate to="/" replace />} />`

## Emojis

- Do not add emojis in frontend UI text unless explicitly requested
- Prefer plain text in logs and user-facing messages

## Summary

| Concern | Library/Pattern |
|---|---|
| UI Components | Radix Themes (`@radix-ui/themes`) |
| Layout & Containers | Radix `Flex` and `Box` |
| Styling | Tailwind CSS + `x-` prefixed custom classes |
| Toasts | React Toastify (`react-toastify`) |
| Icons | Tabler Icons (`@tabler/icons-react`) |
| State Management | Zustand (`zustand`) |
| Routing | React Router (`react-router-dom`) |
