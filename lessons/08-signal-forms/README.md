# Lesson 08 – Signal Forms (stable in Angular 22)

## Theory
Angular now has three form systems: template-driven, reactive and **Signal Forms**. Signal Forms are the modern choice for new code. A form is built from a **model signal**; the form mirrors it as a tree of fields (`FieldTree`).

```ts
import { form, FormField, required, email, minLength } from '@angular/forms/signals';

model = signal({ email: '', password: '' });
loginForm = form(this.model, p => {
  required(p.email, { message: 'Email is required' });
  email(p.email, { message: 'Invalid email' });
  minLength(p.password, 8, { message: 'At least 8 characters' });
});
```
```html
<input type="email" [formField]="loginForm.email" />
@if (loginForm.email().touched() && loginForm.email().invalid()) {
  @for (e of loginForm.email().errors(); track e.kind) { <small>{{ e.message }}</small> }
}
```

### Field state signals
`value()`, `valid()`, `invalid()`, `touched()`, `dirty()`, `errors()`, `disabled()`, `hidden()`, `readonly()` – all signals, so they work naturally with OnPush.

### Schema helpers
`required`, `email`, `minLength`, `maxLength`, `min`, `max`, `pattern`, `disabled`, `hidden`, `readonly`, `debounce`, `validate` (custom). Angular 22 also adds date validators such as `minDate` / `maxDate` and a `getError()` method on fields.

### Custom controls
Implement `FormValueControl` (instead of `ControlValueAccessor`) to make your own component bindable with `[formField]`.

> **Version note:** the directive was called `Field`/`[field]` in early v21 previews; in current docs it is `FormField`/`[formField]`. Check <https://angular.dev/essentials/signal-forms> if your version differs.

## Practical
`code/register-form.ts` – registration form with sync validation, custom cross-field rule and submit.

## Exercises
1. Add a "confirm password" field with a custom `validate`.
2. Show the submit button disabled while the form is invalid.
3. Add `debounce(p.username, 400)` and simulate an async "username taken" check.

## Quiz
1. What backs a Signal Form? *(a writable model signal)*
2. Which interface replaces ControlValueAccessor for custom controls? *(FormValueControl)*
