import { TestBed } from '@angular/core/testing';
import { TaskStore } from './task-store';

describe('TaskStore', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('adds and toggles tasks', () => {
    const store = TestBed.inject(TaskStore);
    store.add('Learn signals', 'high');
    expect(store.remaining()).toBe(1);
    store.toggle(store.tasks()[0].id);
    expect(store.remaining()).toBe(0);
  });
});
