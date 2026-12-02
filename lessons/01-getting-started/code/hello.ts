import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-hello',
  template: `
    <h2>Hello, {{ name() }}!</h2>
    <button (click)="rename()">Change name</button>
  `,
})
export class Hello {
  name = signal('Angular 22');

  rename() {
    this.name.set('Learner');
  }
}
