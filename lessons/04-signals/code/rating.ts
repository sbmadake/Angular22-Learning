import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-rating',
  template: `
    @for (s of [1, 2, 3, 4, 5]; track s) {
      <button (click)="value.set(s)">{{ s <= value() ? '★' : '☆' }}</button>
    }
  `,
})
export class Rating {
  value = model(0); // two-way bindable
}

@Component({
  selector: 'app-rating-demo',
  imports: [Rating],
  template: `
    <app-rating [(value)]="stars" />
    <p>You rated: {{ stars() }}</p>
  `,
})
export class RatingDemo {
  stars = signal(3);
}
