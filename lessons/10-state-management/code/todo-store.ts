import { Injectable, computed, signal } from '@angular/core';

export interface Todo { id: number; title: string; done: boolean; }
export type Filter = 'all' | 'active' | 'done';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  // state
  private readonly _todos = signal<Todo[]>([]);
  private readonly _filter = signal<Filter>('all');
  private nextId = 1;

  // selectors
  readonly todos = this._todos.asReadonly();
  readonly filter = this._filter.asReadonly();
  readonly visible = computed(() => {
    const f = this._filter();
    return this._todos().filter(t => (f === 'all' ? true : f === 'done' ? t.done : !t.done));
  });
  readonly remaining = computed(() => this._todos().filter(t => !t.done).length);

  // actions
  add(title: string) {
    const trimmed = title.trim();
    if (!trimmed) return;
    this._todos.update(list => [...list, { id: this.nextId++, title: trimmed, done: false }]);
  }
  toggle(id: number) {
    this._todos.update(list => list.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }
  remove(id: number) {
    this._todos.update(list => list.filter(t => t.id !== id));
  }
  clearCompleted() {
    this._todos.update(list => list.filter(t => !t.done));
  }
  setFilter(f: Filter) {
    this._filter.set(f);
  }
}
