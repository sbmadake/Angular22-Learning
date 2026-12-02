# Lesson 01 – Getting Started with Angular 22

## Goals
- Understand what Angular is and what is new in version 22
- Install the tooling and create your first app
- Know what every generated file does

## Theory

### What is Angular?
Angular is a TypeScript-first, batteries-included framework from Google for building single-page web apps. It ships with routing, forms, HTTP, testing, SSR and a CLI.

### What is new in Angular 22 (June 2026)
Angular 22 is mostly a **stabilisation release** – experiments from v20/v21 became production-ready:
- **Signal Forms** and the **resource API** are stable
- **OnPush is the default** change detection for new components (the old default is now called `Eager`)
- **HttpClient uses Fetch** by default
- `@angular/aria` (accessible headless UI primitives) is stable
- New DI helpers: `@Service`, `injectAsync` and an experimental `debounced()` signal helper
- Requires **TypeScript 6** and **Node 22+**
- Experimental **WebMCP** support so apps/forms can be exposed as tools to AI agents

### Core building blocks
| Concept | One-liner |
|---|---|
| Component | class + template + styles = a piece of UI |
| Template | HTML with bindings and control flow |
| Signal | reactive value that tells Angular exactly what to update |
| Service | reusable logic, shared via dependency injection |
| Router | maps URLs to components |

## Practical

1. Check versions
   ```bash
   node -v        # v22 or newer
   npm -v
   ```
2. Install the CLI and create an app
   ```bash
   npm install -g @angular/cli
   ng version
   ng new my-playground --style=scss
   cd my-playground
   ng serve
   ```
   Open <http://localhost:4200>.
3. Explore the structure

   | Path | Purpose |
   |---|---|
   | `src/main.ts` | bootstraps the app |
   | `src/app/app.ts` | root component |
   | `src/app/app.html` / `app.scss` | its template and styles |
   | `src/app/app.config.ts` | app-wide providers (router, http…) |
   | `src/app/app.routes.ts` | route table |
   | `angular.json` | CLI build configuration |
4. Copy this lesson's code and use it:
   ```bash
   ./scripts/apply-lesson.sh 01 ../my-playground
   ```
   Then in `src/app/app.ts` import `Hello` from `./lessons/01-getting-started/hello` and put `<app-hello />` into `app.html`.

## Exercises
1. Change the greeting name and watch hot reload update the page.
2. Run `ng generate component profile` and look at the files created.
3. Run `ng build` and inspect the `dist/` folder.

## Quiz
1. Which Node version does Angular 22 need? *(22+)*
2. What is the default change detection strategy in Angular 22? *(OnPush)*
3. Which file bootstraps the application? *(main.ts)*

## Summary
You installed the CLI, created an app and met the big ideas of Angular 22.
