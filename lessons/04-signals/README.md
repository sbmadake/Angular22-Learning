# Lesson 04 – Signals (the heart of Angular 22)

## Goals
`signal`, `computed`, `effect`, `linkedSignal`, signal-based `input()` / `output()` / `model()`, and RxJS interop.

## Theory
A **signal** is a wrapper around a value that notifies consumers when it changes. Angular knows which templates read which signals, so it updates only what changed. Angular 22 is zoneless-ready and OnPush by default, so signals are the recommended way to hold UI state.

| API | Use |
|---|---|
| `signal(v)` | writable state – `set`, `update` |
| `computed(() => …)` | derived read-only value, lazily cached |
| `effect(() => …)` | side effects (logging, DOM APIs, localStorage). **Not** for setting other state |
| `linkedSignal(() => …)` | writable state that resets when its source changes |
| `input()` / `input.required()` | component inputs as signals |
| `output()` | typed events |
| `model()` | two-way bindable input |
| `toSignal(obs$)` / `toObservable(sig)` | RxJS interop (`@angular/core/rxjs-interop`) |

### Rules of thumb
1. Prefer `computed` over `effect` for derived values.
2. Never mutate objects/arrays inside a signal – create new ones (`update(a => [...a, x])`).
3. Read signals by calling them: `count()`.

## Practical
`code/counter.ts` shows signal, computed, effect and linkedSignal together; `code/rating.ts` shows `model()` two-way binding.

## Exercises
1. Add a `reset()` method to the counter.
2. Use `effect` to persist `count` to `localStorage` (guard for SSR).
3. Build a shopping list with `signal<string[]>` and a computed item count.

## Quiz
1. Difference between `computed` and `effect`? *(computed derives a value; effect performs side effects)*
2. When does a `linkedSignal` reset? *(when its source signal changes)*

## Summary
Signals give fine-grained, predictable reactivity with less boilerplate than RxJS for UI state.
