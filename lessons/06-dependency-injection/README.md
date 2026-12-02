# Lesson 06 – Dependency Injection

## Theory
DI means a class *asks* for what it needs instead of creating it. Angular's injector builds and shares instances.

```ts
@Injectable({ providedIn: 'root' })   // one app-wide singleton, tree-shakable
export class Logger { log(m: string) { console.log(m); } }

export class Foo { private logger = inject(Logger); }   // preferred over constructor params
```

### Provider scopes
| Where | Lifetime |
|---|---|
| `providedIn: 'root'` | whole app |
| `providers: [...]` on a component | one instance per component instance |
| route `providers` | per route subtree |

### InjectionToken – inject non-class values
```ts
export const API_URL = new InjectionToken<string>('API_URL');
// app.config.ts: { provide: API_URL, useValue: 'https://api.example.com' }
```

### New in Angular 22 *(check angular.dev for the final API – parts are new)*
- **`@Service`** – a decorator that is a shortcut for `@Injectable({ providedIn: 'root' })` and discourages constructor-based injection (use `inject()`).
- **`injectAsync`** – load a service lazily (code-split) the first time it is needed, so big dependencies do not bloat the initial bundle.

## Practical
`code/logger.ts`, `code/api-config.ts` and `code/user-list.ts` – a root service, an injection token and a component using both.

## Exercises
1. Provide a different `Logger` implementation in a component's `providers` and observe the effect.
2. Create a `ThemeService` holding a `signal<'light'|'dark'>` and toggle it from two components.
3. Try `@Service` on a new service and compare with `@Injectable`.

## Quiz
1. What is `providedIn: 'root'` good for? *(singleton + tree-shaking)*
2. How do you inject a primitive config value? *(InjectionToken)*
