interface Todo {
  id: number;
  title: string;
  done: boolean;
}

type Status = 'idle' | 'loading' | 'error';

function first<T>(items: T[]): T | undefined {
  return items[0];
}

class TodoList {
  private readonly items: Todo[] = [];

  add(title: string): Todo {
    const todo: Todo = { id: this.items.length + 1, title, done: false };
    this.items.push(todo);
    return todo;
  }

  get all(): readonly Todo[] {
    return this.items;
  }
}

async function fetchTodos(): Promise<Todo[]> {
  return [{ id: 1, title: 'Learn TypeScript', done: true }];
}

const update: Partial<Todo> = { done: true };
const status: Status = 'idle';

const list = new TodoList();
list.add('Learn Angular 22');
console.log(list.all, first(list.all), update, status);
fetchTodos().then(console.log);
