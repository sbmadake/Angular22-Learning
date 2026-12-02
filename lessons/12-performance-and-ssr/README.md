# Lesson 12 – Performance, Zoneless & SSR

## Theory
1. **Zoneless** – new apps run without Zone.js; change detection is driven by signals, events and `markForCheck`. Smaller bundles, better stack traces.
2. **OnPush by default** (v22) – fewer checks. Keep state in signals and avoid mutating objects.
3. **Lazy loading** – `loadComponent`, `loadChildren`, `@defer`.
4. **`NgOptimizedImage`** – `<img ngSrc="…" width="400" height="300" priority>` for LCP images.
5. **Track expressions** – always give `@for` a stable `track`.
6. **SSR & hydration** – `ng add @angular/ssr` renders HTML on the server; hydration reuses it in the browser. Add **incremental hydration** with `@defer (hydrate on viewport)`.
7. **Bundle analysis** – `ng build --stats-json` then inspect with `esbuild` analyzer.
8. **Avoid heavy work in templates** – use `computed` rather than function calls that recompute.

## Practical
`code/optimized-image.ts` and `code/defer-example.ts`.

## Exercises
1. Run `ng add @angular/ssr` on your playground and check "view source".
2. Defer a heavy component with `on viewport` and verify a separate chunk in `ng build` output.
3. Measure with Lighthouse before/after.

## Quiz
1. What does zoneless mean? *(no Zone.js patching; signals trigger updates)*
2. Which attribute marks the LCP image? *(`priority` on NgOptimizedImage)*
