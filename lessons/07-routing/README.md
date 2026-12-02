# Lesson 07 – Routing

## Theory
The router maps URLs to components.

```ts
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'users/:id', component: UserDetail },
  { path: 'admin', loadComponent: () => import('./admin').then(m => m.Admin), canActivate: [authGuard] },
  { path: '**', component: NotFound },
];
```
- **Setup**: `provideRouter(routes, withComponentInputBinding())` in `app.config.ts`.
- **Component input binding**: route params/query params arrive as signal `input()`s – no `ActivatedRoute` needed.
- **Lazy loading**: `loadComponent` / `loadChildren` split the bundle.
- **Guards** are plain functions (`CanActivateFn`, `CanMatchFn`, `CanDeactivateFn`).
- **Resolvers** (`ResolveFn`) fetch data before activation.
- **Navigation**: `<a routerLink="/users/1" routerLinkActive="active">` or `inject(Router).navigate([...])`.
- Angular 22 adds route-level cleanup improvements for dependencies and cached resources, helping avoid leaks in big apps.

## Practical
`code/app.routes.ts`, `code/user-detail.ts`, `code/auth.guard.ts`. Copy `app.routes.ts` content into your app's routes and add `withComponentInputBinding()`.

## Exercises
1. Add a `/users` list page linking to `/users/:id`.
2. Read a `?tab=` query param as an `input()`.
3. Make a `canDeactivate` guard that warns about unsaved changes.

## Quiz
1. How do route params become inputs? *(withComponentInputBinding)*
2. Difference between `canActivate` and `canMatch`? *(canMatch decides whether the route is even matched/loaded)*
