# Cambo-Go — Next.js & Vue 3 Composable Conversions

This directory contains full, production-ready conversions of the **Cambo-Go** travel agency prototype structured around the **Composable Pattern** for clean separation of concerns and straightforward team development.

## 1. Next.js (App Router + Composable Hooks)

Location: `conversions/nextjs-cambo-go/`

- **Routing**: Next.js 15 App Router (`src/app/page.tsx`, `src/app/destinations/page.tsx`, `src/app/destinations/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`).
- **Composables** (`src/composables/`):
  - `useDestinationExplorer.ts` — reactive keyword search, category, province, and popularity-tier filtering.
  - `useContactForm.ts` — form state, validation rules, error messages, and confirmation state.
- **Run locally**:
  ```bash
  cd conversions/nextjs-cambo-go
  npm install
  npm run dev
  ```

## 2. Vue 3 (Composition API + Composables)

Location: `conversions/vue-cambo-go/`

- **Components & Views**: Vue 3 `<script setup lang="ts">` SFCs (`src/views/*.vue`, `src/components/*.vue`).
- **Composables** (`src/composables/`):
  - `useDestinations.ts` — Vue `ref` and `computed` destination discovery & filtering state.
  - `useNavigation.ts` — shared route, selected destination, and inquiry prefill state.
  - `useContactForm.ts` — Vue `reactive` form fields, `watch`-synced prefill, and validation.
- **Run locally**:
  ```bash
  cd conversions/vue-cambo-go
  npm install
  npm run dev
  ```
