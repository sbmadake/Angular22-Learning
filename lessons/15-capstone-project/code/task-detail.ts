import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskStore } from './task-store';

@Component({
  selector: 'app-task-detail',
  imports: [RouterLink],
  template: `
    @if (task(); as t) {
      <h2>{{ t.title }}</h2>
      <p>Priority: {{ t.priority }}</p>
      <p>Status: {{ t.done ? 'Done ✅' : 'Open' }}</p>
    } @else {
      <p>Task not found.</p>
    }
    <a routerLink="/">← Back</a>
  `,
})
export class TaskDetail {
  private store = inject(TaskStore);
  id = input.required<string>(); // from the :id route param
  task = computed(() => this.store.byId(Number(this.id())));
}
