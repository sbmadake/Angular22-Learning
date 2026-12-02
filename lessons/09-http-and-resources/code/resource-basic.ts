import { Component, resource, signal } from '@angular/core';

interface Todo { id: number; title: string; }

@Component({
  selector: 'app-resource-basic',
  template: `
    <button (click)="id.update(i => i + 1)">Next</button>
    <p>Status: {{ todo.status() }}</p>
    <p>{{ todo.value()?.title }}</p>
  `,
})
export class ResourceBasic {
  id = signal(1);

  todo = resource({
    params: () => ({ id: this.id() }),
    loader: async ({ params, abortSignal }) => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${params.id}`, { signal: abortSignal });
      if (!res.ok) throw new Error('Request failed');
      return (await res.json()) as Todo;
    },
  });
}
