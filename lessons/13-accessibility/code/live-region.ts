import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-live-region',
  template: `
    <button (click)="save()">Save</button>
    <p role="status" aria-live="polite">{{ message() }}</p>
  `,
})
export class LiveRegion {
  message = signal('');
  save() {
    this.message.set('Saved successfully');
  }
}
