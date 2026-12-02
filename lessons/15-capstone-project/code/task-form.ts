import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { form, FormField, required, minLength } from '@angular/forms/signals';
import { TaskStore } from './task-store';
import { Priority } from './task.model';

@Component({
  selector: 'app-task-form',
  imports: [FormField],
  template: `
    <h2>New task</h2>
    <form (submit)="submit($event)">
      <label>
        Title
        <input [formField]="f.title" />
      </label>
      @if (f.title().touched()) {
        @for (e of f.title().errors(); track e.kind) { <small class="err" role="alert">{{ e.message }}</small> }
      }

      <label>
        Priority
        <select [formField]="f.priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      <button type="submit" [disabled]="f().invalid()">Add task</button>
    </form>
  `,
  styles: `label { display: block; margin: .6rem 0; } .err { color: crimson; display: block; }`,
})
export class TaskForm {
  private store = inject(TaskStore);
  private router = inject(Router);

  model = signal<{ title: string; priority: Priority }>({ title: '', priority: 'medium' });

  f = form(this.model, p => {
    required(p.title, { message: 'Title is required' });
    minLength(p.title, 3, { message: 'Use at least 3 characters' });
  });

  submit(event: Event) {
    event.preventDefault();
    if (this.f().invalid()) return;
    const { title, priority } = this.model();
    this.store.add(title, priority);
    this.router.navigateByUrl('/');
  }
}
