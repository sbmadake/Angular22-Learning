# Lesson 13 – Accessibility (a11y) & `@angular/aria`

## Theory
Accessibility means everyone, including keyboard and screen-reader users, can use your app.

### Fundamentals
- Use **semantic HTML** (`<button>`, `<nav>`, `<main>`, `<label>`) before ARIA.
- Every input needs a **label**; every image needs `alt`.
- Everything must work with the **keyboard** (Tab, Enter, Space, Esc, arrows).
- Keep a visible **focus** style.
- Colour contrast ≥ 4.5:1 for body text.
- Announce dynamic changes with `aria-live`.
- Move focus on route changes / dialog open.

### `@angular/aria` (stable in v22)
A set of **headless** (unstyled) accessible UI primitives – tabs, accordion, menu, listbox, combobox, tree, grid and more – that implement WAI-ARIA keyboard/focus behaviour while you provide the styling. v22 integrates it with Signal Forms. See <https://angular.dev> for the current list of directives and their selectors.

### Tools
Lighthouse, axe DevTools, NVDA/VoiceOver, `eslint-plugin-jsx-a11y`-style Angular template lint rules (`@angular-eslint/template`).

## Practical
`code/live-region.ts` – announces status messages to screen readers.
`code/a11y-checklist.md` – use before every PR.

## Exercises
1. Navigate your capstone with only the keyboard and fix anything unreachable.
2. Run Lighthouse a11y audit and reach 100.
3. Replace a custom tab implementation with `@angular/aria` tabs.

## Quiz
1. First rule of ARIA? *(Prefer native HTML elements)*
2. Which attribute announces updates? *(aria-live)*
