# Lesson 03 – Components & Templates

## Goals
Build components, use data/event binding, the modern **control flow** (`@if`, `@for`, `@switch`, `@let`, `@defer`), and understand OnPush-by-default.

## Theory

### Anatomy of a component
```ts
@Component({
  selector: 'app-card',
  template: `...`,      // or templateUrl
  styles: `...`,        // or styleUrl
  imports: [],          // other components/directives/pipes used in the template
})
export class Card {}
```
All components are **standalone** (no NgModules).

### Bindings
| Syntax | Meaning |
|---|---|
| `{{ value }}` | interpolation |
| `[prop]="expr"` | property binding |
| `(event)="handler()"` | event binding |
| `[(ngModel)]` / `[(value)]` | two-way binding |
| `[class.active]="isOn()"`, `[style.width.px]="w()"` | class / style binding |

### Control flow (built-in, no imports needed)
```html
@if (loggedIn()) { <p>Welcome</p> } @else { <p>Please log in</p> }

@for (item of items(); track item.id) { <li>{{ item.name }}</li> }
@empty { <li>No items</li> }

@switch (role()) { @case ('admin') { … } @default { … } }

@let total = price() * quantity();   <!-- local template variable -->
```
`track` is **required** in `@for` – it lets Angular reuse DOM nodes.

### Deferrable views
```html
@defer (on viewport) { <app-heavy-chart /> }
@placeholder { <p>Scroll to load chart</p> }
@loading (minimum 500ms) { <p>Loading…</p> }
```
Triggers: `on idle`, `on viewport`, `on interaction`, `on hover`, `on timer(2s)`, `when condition`.

### Change detection: OnPush is the default
In Angular 22 a component without `changeDetection` is `OnPush`: it re-renders when
- a signal read in its template changes,
- an input reference changes,
- an event handler in its template fires,
- `markForCheck()` is called.

The old behaviour still exists as `ChangeDetectionStrategy.Eager` if you need it while migrating.

## Practical
`code/` contains a `product-list` component (control flow, signals, events) and a `product-card` child. Apply and render it:
```bash
./scripts/apply-lesson.sh 03 ../my-playground
```

## Exercises
1. Add a search box and filter products with a `computed()`.
2. Show `@empty` text when the filter matches nothing.
3. Wrap a heavy block in `@defer (on interaction)`.

## Quiz
1. Why is `track` mandatory in `@for`? *(efficient DOM reuse)*
2. What does `@let` do? *(declares a template-local variable)*

## Summary
Components + signals + control flow are the daily bread of Angular 22.
