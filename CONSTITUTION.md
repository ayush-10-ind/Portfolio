# ViktryLabs Codebase Constitution
*The Definitive Engineering Rulebook, Architectural Guidelines, and Quality Standards*
*Version 1.0.0 — Target Standard: Zero-Debt, Enterprise Scale Next.js 15 Setup*

---

## 1. Coding Standards & Conventions

### 1.1 Strict TypeScript Requirements
We enforce strict TypeScript configurations to capture errors at compile-time rather than runtime.
* **No Implicit Any (`noImplicitAny: true`)**: Explicit type signatures are mandatory for every function parameter, object structure, and return type. The use of `any` is a blockable linter error.
* **Type Narrowing & Guarding**: Utilize TypeScript type guards (`is` operator) or assertion signatures when handling payloads from external APIs or CMS integrations.
* **Avoid Type Assertions (As)**: Do not use `as SomeType` or `!` (non-null assertion) unless wrapping browser APIs that guarantee DOM nodes are present (e.g. canvas hooks). Always prefer safe nullish coalescing (`??`) or conditional structures.
* **Inline Type Definitions vs Interfaces**:
  - Use `interface` for object models, component props, and API response structures to enable declaration merging if extended later.
  - Use `type` for unions, intersections, callbacks, utility types, and key maps.

```typescript
// BAD: Unsafe typing and implicit assumptions
function getProjectDetails(project: any) {
  return project.data.title;
}

// GOOD: Fully typed interface and strict safety
interface IProjectResponse {
  id: string;
  attributes: {
    title: string;
    launchDate: string;
    budget: number;
  };
}

export function getProjectDetails(project: IProjectResponse): string {
  return project.attributes.title;
}
```

### 1.2 Import Ordering and Module Hygiene
Imports must be clean, structured, and grouped by responsibility using path aliases. Standard path aliasing must target `@/*` mapping to `src/*`.

```typescript
// 1. React & Next.js Core Libraries
import { useState, useEffect, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// 2. Third-Party Packages & State Management
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { z } from "zod";

// 3. Context Providers & Global State Hooks
import { useTheme } from "@/providers/theme-provider";
import { useCursor } from "@/providers/cursor-provider";

// 4. Custom React Hooks (Hooks Folder)
import { useMediaQuery } from "@/hooks/use-media-query";
import { useMagnetic } from "@/hooks/use-magnetic";

// 5. Shared, Card & Interactive UI Components
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { FeatureCard } from "@/components/cards/feature-card";

// 6. Schema Definitions, Types, and Constants
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/constants/routes";
import { IFeatureItem } from "@/types";

// 7. Utility Helper Functions & Styles
import { cn } from "@/utils/cn";
import { formatNumber } from "@/utils/formatters";
import "@/styles/globals.css";
```

---

## 2. Architecture & Design Principles

### 2.1 Next.js 15 App Router Separation (RSC vs. RCC)
We maintain a strict conceptual divide to keep client-side JavaScript minimal.
* **React Server Components (RSC)**: 
  - By default, all pages, layout shells, dynamic directories, and heavy visual templates are RSCs.
  - RSCs fetch data directly from databases/APIs (no fetch state hooks needed), write static metadata, and run purely on the server.
* **React Client Components (RCC)**:
  - Add `'use client'` at the top of a file only if it implements:
    - React state or lifecycle hooks (`useState`, `useReducer`, `useEffect`, `useLayoutEffect`, `useContext`).
    - Event handlers (`onClick`, `onChange`, `onSubmit`).
    - Browser APIs (pointer coordinates, canvas rendering, window boundaries).
  - RCCs should remain leaf nodes in the DOM tree, receiving fetched data as read-only properties from RSC parents.

```
                  ┌──────────────────────────────┐
                  │   RSC: Page Layout Wrapper   │
                  │   (Fetches database payloads)│
                  └──────────────┬───────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────┐
                  │    RSC: Product List Grid    │
                  │    (Loops database values)   │
                  └──────────────┬───────────────┘
                                 │
                                 ▼
                  ┌──────────────────────────────┐
                  │  RCC: Filter Toggle Button   │
                  │  (Manages client click state)│
                  └──────────────────────────────┘
```

### 2.2 Feature Slicing Strategy
When features grow beyond static presentation elements, separate them into dedicated folders within `src/features/`.
* Example: `src/features/proposal-generator/` contains its own API handlers, client forms, schema validations (`schema.ts`), and localized hooks.
* Components outside a feature folder cannot import files from that feature folder's internal directories, ensuring the code remains modular and easy to refactor.

---

## 3. Folder Conventions & Tree Reference

The folder structure below is designed for clean separation and maintainability:

```
src/
├── app/                  # Route layouts, pages, loading states, error boundaries, API endpoints.
├── components/           # Reusable UI components.
│   ├── ui/               # Atom-level customized shadcn primitives (Button, Dialog, Input, Toasts).
│   ├── layout/           # Shared page structural layouts (Header, Footer, NavigationBar).
│   ├── shared/           # Broad layout containers (Container, SectionWrapper).
│   ├── animations/       # Framer Motion transitions/reveal wrappers (FadeIn, RevealText).
│   ├── backgrounds/      # Interactive digital backgrounds (Spotlight, Noise, Canvas Aurora).
│   ├── effects/          # Custom mouse interactions (Magnetic containers, Cursor overlays).
│   ├── forms/            # Form setups (React Hook Form interfaces).
│   ├── cards/            # Standard visual card templates (ObsidianCard, GlassCard).
│   ├── navigation/       # Navigation items (Link transitions, Mobile Drawer menus).
│   ├── typography/       # Headings and font-size wrappers.
│   ├── sections/         # General page divisions.
│   └── icons/            # Customized Outline SVGs.
├── features/             # Scalable product modules (auth, client-dashboard, proposal-generator).
├── hooks/                # Global React hooks (use-media-query, use-scroll-direction).
├── lib/                  # Third-party library clients and mock definitions (supabase, sanity, stripe).
├── providers/            # React Context Provider wrappers (Theme, Lenis, Toast, Modal).
├── constants/            # Hardcoded route strings, menu pathways, lookup variables.
├── types/                # Unified TypeScript type structures.
├── styles/               # Global CSS files, Tailwind token overrides.
├── utils/                # Helper functions (cn, formatters, mathematically mapped offsets).
├── animations/           # Global GSAP registering scripts and settings.
└── config/               # System configurations (site, seo, theme, analytics configs).
```

---

## 4. Naming Conventions

Consistency in naming allows teams to quickly understand and navigate the codebase.

| Entity Type | Convention | Example |
| :--- | :--- | :--- |
| **Component Files** | PascalCase | `ObsidianCard.tsx`, `HeroWrapper.tsx` |
| **Component Functions** | PascalCase | `export function ObsidianCard() {}` |
| **Utility Files** | kebab-case | `format-currency.ts`, `local-storage.ts` |
| **Hook Files** | kebab-case (prefixed `use-`) | `use-scroll-direction.ts`, `use-magnetic.ts` |
| **Hook Functions** | camelCase (prefixed `use`) | `export function useScrollDirection() {}` |
| **Variables / Functions** | camelCase | `const currentOffset = 100;`, `function getPayload() {}` |
| **Constants** | UPPER_SNAKE_CASE | `const MAX_UPLOAD_LIMIT = 5242880;` |
| **TypeScript Types** | PascalCase | `type TransitionPreset = 'instant' | 'slow';` |
| **TypeScript Interfaces** | PascalCase (prefixed `I`) | `interface ICardProps {}` |

---

## 5. Accessibility Rules (WCAG 2.2 AA)

* **Contrast Integrity**: All text colors must satisfy a minimum contrast ratio of 4.5:1 against their background (or 3:1 for text larger than 18pt).
* **Keyboard Navigation & Outline Controls**:
  - Focus states must never be disabled globally. Every active component must display focus states using custom, highly visible rings:
    `focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:outline-none`.
  - Layout structures must use semantic HTML tags (`<header>`, `<main>`, `<nav>`, `<article>`, `<section>`, `<footer>`).
* **ARIA & Screen Readers**:
  - Custom buttons that only contain icons must specify an `aria-label` attribute describing their action.
  - Interactive custom elements must include ARIA descriptors (e.g. `aria-expanded="true"`, `role="tablist"`).
* **Reduced Motion Options**:
  - Framer Motion components must check the system `prefers-reduced-motion` media query using the `useReducedMotion` hook. If active, disable position transitions and fallback to simple opacity fades.
  - GSAP animations must check the system settings before registering:
    ```javascript
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mediaQuery.matches) {
      // Register GSAP scroll triggers and path transformations
    }
    ```

---

## 6. Performance Requirements & Asset Standards

All code and assets must target a **100/100 Lighthouse Score**.

* **Dynamic Splitting**:
  - Heavy canvas rendering systems (particles, aurora shaders, complex 3D visual models) must use `next/dynamic` with `ssr: false` to delay loading until the client shell is ready.
* **Suspense Boundaries**:
  - Any component reading URL parameters (e.g., search forms) must be wrapped in a `Suspense` boundary to prevent blocking server-side page rendering.
* **Next.js Image Guidelines**:
  - Static images must use Next.js's `<Image />` component with defined `sizes` attributes to serve appropriately sized images to different devices:
    `sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"`.
  - Format requirements: Save raster assets as `.webp` or `.avif`. Vectors must be optimized using SVGO.
* **CSS & Animation Optimization**:
  - Animations must target CSS properties that run on the GPU (e.g. `transform`, `opacity`) instead of triggering browser layout calculations (e.g. animating `height`, `width`, `top`, or `left`).

---

## 7. Animation Standards & Timing Scales

To create a premium experience (similar to Apple or Stripe), all movement must follow a unified system of speed curves:

```
[Instant Transition] ────── 100ms ── (Simple hover states, menu toggles)
[Fast Transition] ───────── 200ms ── (Button states, tab switches, list expansions)
[Standard Transition] ───── 300ms ── (Dropdown panels, modal triggers, small drawer reveals)
[Slow Transition] ───────── 500ms ── (Page sweeps, card reveals, large slide-ins)
[Deliberate Motion] ─────── 800ms ── (Scroll reveals, header transitions, hero entrances)
```

### 7.1 Curve Specifications
* **Premium Curve (easeOutExpo)**: `cubic-bezier(0.16, 1, 0.3, 1)` — Rapid initial movement that slows down smoothly.
* **Magnetic Transition**: `cubic-bezier(0.25, 1, 0.5, 1)` — Responsive, natural easing for elements tracking cursor movements.
* **GSAP Settings**: Use `power4.out` or `expo.out` to align custom GSAP timelines with Framer Motion presets.

---

## 8. SEO Standards & Metadata Configurations

We use Next.js 15's built-in metadata APIs to generate highly optimized, crawler-friendly pages:

* **Static Metadata**: Defined at page or route levels using exportable configuration objects:
  ```typescript
  import { Metadata } from "next";
  
  export const metadata: Metadata = {
    title: "Services | AI-First Digital Engineering | ViktryLabs",
    description: "Explore our specialized tech services, including Next.js platform development, custom AI systems, and automated workflows.",
  };
  ```
* **Structured Data (JSON-LD)**:
  - Add structured JSON-LD scripts to pages to help search engines understand company structures, products, and articles.
* **Heading Rules**:
  - Maintain a strict heading hierarchy: Only one `<h1>` per page, followed by logical nesting of `<h2>` down to `<h6>`. Do not skip heading levels for visual styling (use Tailwind classes to style headings instead).

---

## 9. Git Workflow & Release Lifecycle

We use a structured branch and commit pipeline to keep our version history clean and reliable:

```
                  ┌──────────────────────────────┐
                  │         main (PROD)          │
                  └──────────────▲───────────────┘
                                 │ (Tags: v1.0.0, v1.1.0)
                                 │
                  ┌──────────────┴───────────────┐
                  │       develop (STAGE)        │
                  └──────────────▲───────────────┘
                                 │
                                 │ (PR Merge)
                                 │
            ┌────────────────────┴────────────────────┐
            │                                         │
 ┌──────────┴──────────┐                   ┌──────────┴──────────┐
 │ feature/s1-theme    │                   │   fix/s1-buttons    │
 └─────────────────────┘                   └─────────────────────┘
```

* **Branch Naming**:
  - Feature development: `feature/s[sprint-number]-[short-description]` (e.g. `feature/s1-theme-tokens`).
  - Bug fixes: `fix/s[sprint-number]-[short-description]` (e.g. `fix/s1-safari-backdrop-blur`).
* **Conventional Commits**:
  - `feat: [description]` — Add new features.
  - `fix: [description]` — Bug fixes.
  - `docs: [description]` — Updates to documentation or readmes.
  - `refactor: [description]` — Structural changes without changing features.
  - `perf: [description]` — Performance optimizations.
* **Pull Request Checklist**:
  - Verify that local TypeScript compiler validation passes: `npx tsc --noEmit`.
  - Verify that linter passes: `npx eslint .`.
  - Ensure the production build completes successfully: `npm run build`.
  - Confirm the feature meets accessibility and contrast benchmarks.

---

## 10. Testing Philosophy

* **Unit Testing**: Target core business utilities (currency formatting, date manipulations, permission checks) inside `src/utils/` using Jest or Vitest.
* **Component Testing**: Test interactive UI components (form fields, customized sliders, active modals) with React Testing Library.
* **E2E & Integration Testing**: Set up Playwright to test critical user flows (e.g., booking a consultation, submitting forms).
* **Code Coverage Target**: Maintain 80% coverage on core business utilities and feature APIs.

---

## 11. Security Guidelines

* **Environment Variable Safety**:
  - All keys, API endpoints, and database connection strings must be saved in `.env` files.
  - Never commit credentials to version control. Validate configurations using Zod schemas at runtime.
* **Sanitize Inputs**:
  - Sanitize all raw HTML, input text, or query parameters before rendering them in the DOM to protect against Cross-Site Scripting (XSS) attacks.
* **RSC Route Security**:
  - Perform authorization checks directly inside server components before retrieving data or rendering views.

---

## 12. Maintainability & Clean Code Guidelines

* **Dry vs. Wet Balance**:
  - Don't build abstract wrappers for simple components early on. Write duplication once or twice before extracting code into shared components.
* **Dependency Budget**:
  - Keep third-party packages to a minimum. Regularly review packages to avoid bloating the application bundle.
* **Documentation**:
  - Add inline comments for non-obvious code paths, mathematical calculations in hooks, or complex animations. Use TSDoc comments to document exported components and functions.
