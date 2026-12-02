import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { form, FormField, required, email, minLength, validate } from '@angular/forms/signals';

@Component({
  selector: 'app-register-form',
  imports: [FormField, JsonPipe],
  template: `
    <form (submit)="onSubmit($event)">
      <label>Name <input [formField]="f.name" /></label>
      <label>Email <input type="email" [formField]="f.email" /></label>
      <label>Password <input type="password" [formField]="f.password" /></label>
      <label>Confirm <input type="password" [formField]="f.confirm" /></label>

      @for (field of [f.name, f.email, f.password, f.confirm]; track $index) {
        @if (field().touched()) {
          @for (e of field().errors(); track e.kind) { <small class="err">{{ e.message }}</small> }
        }
      }

      <button type="submit" [disabled]="f().invalid()">Register</button>
    </form>
    <pre>{{ model() | json }}</pre>
  `,
  styles: `
    label { display: block; margin: .5rem 0; }
    .err { color: crimson; display: block; }
  `,
})
export class RegisterForm {
  model = signal({ name: '', email: '', password: '', confirm: '' });

  f = form(this.model, p => {
    required(p.name, { message: 'Name is required' });
    required(p.email, { message: 'Email is required' });
    email(p.email, { message: 'Enter a valid email' });
    minLength(p.password, 8, { message: 'Password needs 8+ characters' });
    validate(p.confirm, ctx =>
      ctx.value() === ctx.valueOf(p.password)
        ? null
        : { kind: 'mismatch', message: 'Passwords do not match' },
    );
  });

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.f().valid()) {
      console.log('Submitting', this.model());
    }
  }
}
