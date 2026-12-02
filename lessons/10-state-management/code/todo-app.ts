import { Component, inject } from '@angular/core';
import { TodoStore } from './todo-store';

@Component({
  selector: 'app-todo-app',
  template: `
    <h2>Todos ({{ store.remaining() }} left)</h2>
    <input #box placeholder="What needs doing?" (keydown.enter)="store.add(box.value); box.value = ''" />

    <div>
      @for (f of ['all', 'active', 'done']; track f) {
        <button (click)="store.setFilter($any(f))" [disabled]="store.filter() === f">{{ f }}</button>
      }
      <button (click)="store.clearCompleted()">Clear completed</button>
    </div>

    <ul>
      @for (t of store.visible(); track t.id) {
        <li>
          <input type="checkbox" [checked]="t.done" (change)="store.toggle(t.id)" />
          <span [style.text-decoration]="t.done ? 'line-through' : 'none'">{{ t.title }}</span>
          <button (click)="store.remove(t.id)" aria-label="Delete">✕</button>
        </li>
      } @empty { <li>Nothing here 🎉</li> }
    </ul>
  `,
})
export class TodoApp {
  store = inject(TodoStore);
}
