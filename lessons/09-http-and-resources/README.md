# Lesson 09 – HTTP, `resource` & `httpResource`

## Theory
- **HttpClient** – provide with `provideHttpClient(withInterceptors([...]))`. In Angular 22 it uses the **Fetch API** by default.
- **Interceptors** are functions: add auth headers, handle errors, log.
- **`resource()`** (stable in v22) – async data as signals. It re-runs the loader whenever the signals read in `params` change and cancels stale requests via `abortSignal`.
  Exposes: `value()`, `status()`, `error()`, `isLoading()`, `reload()`.
- **`httpResource()`** – same idea but built on HttpClient (interceptors apply): `httpResource<User[]>(() => '/api/users')`.
- **`rxResource()`** – when your loader returns an Observable.
- **`debounced()` (experimental, v22)** – debounce any signal, e.g. a search box before it drives a resource.

## Practical
`code/auth.interceptor.ts` – functional interceptor.
`code/posts.ts` – a searchable post list using `httpResource` driven by signals.

Add to `app.config.ts`:
```ts
provideHttpClient(withInterceptors([authInterceptor]))
```

## Exercises
1. Add a "Reload" button calling `posts.reload()`.
2. Show a spinner when `posts.isLoading()` and the error message when `posts.error()`.
3. Debounce the search input before it hits the server.

## Quiz
1. How does `resource` avoid race conditions? *(abortSignal cancels outdated loads)*
2. When prefer `httpResource` over `resource`? *(you want HttpClient interceptors/typing)*
