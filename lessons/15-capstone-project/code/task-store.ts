import { Injectable, computed, effect, signal } from '@angular/core';
import { Priority, Task, TaskFilter } from './task.model';

const KEY = 'task-manager:tasks';

function load(): Task[] {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    return raw ? (JSON.parse(raw) as Task[]) : [];
  } catch {
    return [];
  }
}

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly _tasks = signal<Task[]>(load());
  private readonly _filter = signal<TaskFilter>('all');

  readonly tasks = this._tasks.asReadonly();
  readonly filter = this._filter.asReadonly();
  readonly visible = computed(() => {
    const f = this._filter();
    return this._tasks().filter(t => (f === 'all' ? true : f === 'done' ? t.done : !t.done));
  });
  readonly remaining = computed(() => this._tasks().filter(t => !t.done).length);

  constructor() {
    effect(() => {
      const data = JSON.stringify(this._tasks());
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, data);
      } catch {
        /* storage unavailable – ignore */
      }
    });
  }

  byId(id: number) {
    return this._tasks().find(t => t.id === id);
  }
  add(title: string, priority: Priority) {
    const id = Math.max(0, ...this._tasks().map(t => t.id)) + 1;
    this._tasks.update(list => [...list, { id, title: title.trim(), priority, done: false }]);
  }
  toggle(id: number) {
    this._tasks.update(l => l.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  remove(id: number) {
    this._tasks.update(l => l.filter(t => t.id !== id));
  }
  setFilter(f: TaskFilter) {
    this._filter.set(f);
  }
}
