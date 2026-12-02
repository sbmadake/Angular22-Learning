import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header>
      <h1>Task Manager</h1>
      <nav aria-label="Main">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Tasks</a>
        <a routerLink="/new" routerLinkActive="active">New task</a>
      </nav>
    </header>
    <main><router-outlet /></main>
  `,
  styles: `
    header { display: flex; gap: 2rem; align-items: center; padding: 1rem; border-bottom: 1px solid #ddd; }
    nav a { margin-right: 1rem; }
    nav a.active { font-weight: bold; text-decoration: underline; }
    main { padding: 1rem; max-width: 640px; }
  `,
})
export class App {}
