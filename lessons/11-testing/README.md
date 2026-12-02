# Lesson 11 – Testing

## Theory
New Angular CLI projects use **Vitest** (`ng test`). The APIs are Jasmine/Jest-like: `describe`, `it`, `expect`, `vi.fn()`.

Testing pyramid: many **unit tests** (services, pure functions), some **component tests** (`TestBed`), few **e2e tests** (Playwright/Cypress).

### Tips for signal components
- Set inputs with `fixture.componentRef.setInput('name', value)`.
- Call `await fixture.whenStable()` (or `fixture.detectChanges()`) after changes.
- Test **behaviour** (what the user sees), not implementation details.
- Mock HTTP with `provideHttpClientTesting()` + `HttpTestingController`.

## Practical
Copy both spec files next to the sources from lesson 03 and 10, then run:
```bash
ng test
```

## Exercises
1. Test that `TodoStore.toggle()` flips `done`.
2. Test that `ProductCard` hides the button when out of stock.
3. Add a test for an HTTP service using `HttpTestingController`.

## Quiz
1. How do you set a signal input in a test? *(componentRef.setInput)*
2. Which unit is easiest to test? *(pure functions/services)*
