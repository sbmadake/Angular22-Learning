# Lesson 02 – TypeScript Essentials for Angular

Angular 22 requires **TypeScript 6**. You do not need to be an expert, but these features are used everywhere.

## Goals
Types, interfaces, generics, classes, modules, async/await, decorators, utility types.

## Theory
- **Types & inference**: `const n = 5` is inferred as `number`.
- **Interfaces / type aliases** describe the shape of data.
- **Unions & narrowing**: `'idle' | 'loading' | 'error'`.
- **Generics**: reusable typed code – `Signal<T>`, `Array<T>`.
- **Classes & access modifiers**: `private`, `readonly`, `protected`.
- **Modules**: `import` / `export` (every Angular file is a module).
- **Decorators**: `@Component(...)` attaches metadata to a class.
- **Async**: `Promise`, `async/await`.
- **Utility types**: `Partial<T>`, `Pick<T,K>`, `Omit<T,K>`, `Readonly<T>`.
- **Strict mode**: Angular projects enable `strict: true` – embrace it, it catches bugs early.

## Practical
Run the sample with Node (no Angular needed):
```bash
npx tsx lessons/02-typescript-essentials/code/basics.ts
```

## Exercises
1. Add a `priority: 'low' | 'high'` field to `Todo` and fix compile errors.
2. Write a generic `groupBy<T>(items: T[], key: keyof T)` function.
3. Make `fetchTodos` return after a 500 ms delay using `setTimeout` in a `Promise`.

## Quiz
1. What does `Partial<Todo>` do? *(makes all properties optional)*
2. Difference between `interface` and `type`? *(interfaces can be merged/extended; types can alias unions)*

## Summary
Typed code gives you autocomplete, refactoring and fewer runtime errors.
