# Lesson 10 – State Management with Signals

## Theory
For most apps you do **not** need NgRx. A signal-based service gives you a small, testable store:

1. **Private writable state** (`signal`)
2. **Public read-only selectors** (`computed`, `.asReadonly()`)
3. **Methods that update state** (the only way to mutate)

Pattern: `state → selectors → actions`.

When to scale up: very large apps, strict event history/time-travel needs → consider **NgRx SignalStore** (`@ngrx/signals`).

### Local vs global state
- Local UI state → signals inside the component.
- Shared feature state → service scoped to the feature route (`providers` on the route).
- App-wide state (auth, theme) → root service.

## Practical
`code/todo-store.ts` + `code/todo-app.ts`: a complete todo store with filter and persistence.

## Exercises
1. Add `clearCompleted()`.
2. Persist the store in `localStorage` via an `effect` (SSR-safe: check `isPlatformBrowser`).
3. Add undo with a history stack signal.

## Quiz
1. Why expose `asReadonly()`? *(consumers cannot mutate state directly)*
2. Where should side effects live? *(in the store methods or effects, not the template)*
