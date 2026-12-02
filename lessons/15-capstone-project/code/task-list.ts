import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskStore } from './task-store';
import { TaskFilter } from './task.model';

@Component({
  selector: 'app-task-list',
  imports: [RouterLink],
  template: `
    <h2>Tasks</h2>
    <p role="status" aria-live="polite">{{ store.remaining() }} task(s) remaining</p>

    <div role="group" aria-label="Filter">
      @for (f of filters; track f) {
        <button (click)="store.setFilter(f)" [attr.aria-pressed]="store.filter() === f">{{ f }}</button>
      }
    </div>

    <ul>
      @for (t of store.visible(); track t.id) {
        <li>
          <label>
            <input type="checkbox" [checked]="t.done" (change)="store.toggle(t.id)" />
            <span [class.done]="t.done">{{ t.title }}</span>
          </label>
          <small>({{ t.priority }})</small>
          <a [routerLink]="['/tasks', t.id]">details</a>
          <button (click)="store.remove(t.id)" [attr.aria-label]="'Delete ' + t.title">✕</button>
        </li>
      } @empty {
        <li>No tasks yet – <a routerLink="/new">add one</a>.</li>
      }
    </ul>
  `,
  styles: `.done { text-decoration: line-through; opacity: .6; } li { margin: .4rem 0; }`,
})
export class TaskList {
  store = inject(TaskStore);
  filters: TaskFilter[] = ['all', 'active', 'done'];
}
