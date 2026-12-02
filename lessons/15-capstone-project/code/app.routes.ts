import { Routes } from '@angular/router';
import { TaskList } from './task-list';

export const routes: Routes = [
  { path: '', component: TaskList, title: 'Tasks' },
  { path: 'new', loadComponent: () => import('./task-form').then(m => m.TaskForm), title: 'New task' },
  { path: 'tasks/:id', loadComponent: () => import('./task-detail').then(m => m.TaskDetail), title: 'Task' },
  { path: '**', redirectTo: '' },
];
