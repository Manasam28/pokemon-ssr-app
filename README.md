# Pokémon Team Builder & Profile (React + Next.js + TypeScript + SSR)

## Overview

This app implements a Pokémon Team Builder and User Profile using Next.js (App Router), TypeScript, and server-side rendering (SSR) with data from the public PokeAPI.

It is designed to satisfy the following assessment requirements:

- React + TypeScript
- Server-side rendering (SSR)
- PokeAPI integration
- Profile card + editor
- Pokémon team builder
- Persistent state between sessions
- Basic automated tests

All React components are implemented using modern **arrow function components** for consistency and concise expression.

## Why useSyncExternalStore?

The team and user profile are persisted in `localStorage`, which is an external source of truth outside React's state system. In React 18+, accessing external data directly during render can cause tearing and hydration issues, especially with SSR and concurrent rendering.

To handle this correctly, the app uses `useSyncExternalStore` to subscribe to `localStorage` backed stores:

- It provides a **stable, concurrent-safe snapshot** of the team and profile.
- It ensures **server-rendered and client-rendered UI remain consistent**.
- It synchronizes updates across multiple components and browser tabs using the `storage` event.

In short:

> `useSyncExternalStore` is used because the team and profile live in `localStorage`. It gives React a safe, consistent way to subscribe to that external state, prevents hydration mismatches, and keeps the UI in sync across tabs in React 18+.

## Architecture

- `src/app/page.tsx` – SSR entry that fetches an initial Pokémon list and renders both the profile and team builder.
- `src/components/UserProfile/*` – Profile card, editable fields, favourite Pokémon preview, and actions.
- `src/components/TeamBuilder/*` – Search bar, dropdown results, team grid, and individual team members.
- `src/hooks/useUserProfileStore.ts` – External store hook for the user profile using `useSyncExternalStore`.
- `src/lib/pokeapi.ts` – PokeAPI integration for lists and Pokémon details.
- `src/types/pokemon.ts` – Domain-level TypeScript types for Pokémon and `UserProfile`.

## Running the project

```bash
npm install
npm run dev
# in another terminal
npm test
npm run lint
```

Open http://localhost:3000 in your browser to use the app.

## Tests and tooling

- Tests are implemented with Vitest and React Testing Library.
- Husky is configured (via `prepare` script) to run `npm run lint` and `npm test` on each commit.
