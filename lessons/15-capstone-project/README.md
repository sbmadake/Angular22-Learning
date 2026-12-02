# Lesson 15 – Capstone: Task Manager

Combine everything: components, signals, routing, Signal Forms, a store service, lazy loading, tests and deployment.

## Requirements
- List tasks with filter (all / active / done) and a remaining counter
- Create tasks with a Signal Form (title required, min 3 chars, priority)
- Task detail page at `/tasks/:id` (route param → `input()`)
- State in a signal-based store; persisted to `localStorage`
- Lazy-loaded detail page
- Accessible (labels, keyboard, `aria-live` status)
- Unit tests for the store
- Deployed to GitHub Pages

## Step by step
1. `ng new task-manager --style=scss` and `cd task-manager`
2. Copy the files from `code/` into `src/app/` (keep the same names). Replace the generated `app.ts`, `app.routes.ts`, `app.config.ts`.
3. `ng serve` and try it.
4. Add the tests from lesson 11 and run `ng test`.
5. Deploy with the workflow from lesson 14.

## Stretch goals
- Edit and delete tasks, due dates with `minDate`
- Fetch starter tasks with `httpResource`
- Dark mode via a root `ThemeService`
- Replace the tabs with `@angular/aria` tabs
- Enable SSR (`ng add @angular/ssr`)

## Files
| File | Purpose |
|---|---|
| `task.model.ts` | types |
| `task-store.ts` | state, selectors, actions, persistence |
| `app.config.ts` / `app.routes.ts` | providers and routes |
| `app.ts` | shell with nav |
| `task-list.ts` | list page |
| `task-form.ts` | Signal Form |
| `task-detail.ts` | lazy detail page |
