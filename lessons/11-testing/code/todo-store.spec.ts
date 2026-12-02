import { TestBed } from '@angular/core/testing';
import { TodoStore } from '../../10-state-management/code/todo-store';

describe('TodoStore', () => {
  let store: TodoStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(TodoStore);
  });

  it('adds a todo', () => {
    store.add('Write tests');
    expect(store.todos().length).toBe(1);
    expect(store.remaining()).toBe(1);
  });

  it('ignores blank titles', () => {
    store.add('   ');
    expect(store.todos()).toEqual([]);
  });

  it('toggles and filters', () => {
    store.add('A');
    store.toggle(1);
    store.setFilter('done');
    expect(store.visible().length).toBe(1);
    store.setFilter('active');
    expect(store.visible().length).toBe(0);
  });
});
