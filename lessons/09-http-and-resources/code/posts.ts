import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

interface Post { id: number; title: string; body: string; }

@Component({
  selector: 'app-posts',
  template: `
    <input placeholder="Filter by user id (1-10)" (input)="userId.set($any($event.target).value)" />
    <button (click)="posts.reload()">Reload</button>

    @if (posts.isLoading()) { <p>Loading…</p> }
    @if (posts.error()) { <p class="err">Something went wrong.</p> }

    <ul>
      @for (p of posts.value() ?? []; track p.id) { <li>{{ p.title }}</li> }
    </ul>
  `,
})
export class Posts {
  userId = signal('1');

  // re-fetches automatically whenever userId changes
  posts = httpResource<Post[]>(
    () => `https://jsonplaceholder.typicode.com/posts?userId=${this.userId()}`,
  );
}
