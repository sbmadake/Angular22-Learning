import { Component, computed, effect, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <h2>Count: {{ count() }} (double: {{ double() }})</h2>
    <button (click)="count.update(c => c + 1)">+1</button>
    <button (click)="count.set(0)">reset</button>

    <h3>linkedSignal demo</h3>
    <select (change)="category.set($any($event.target).value)">
      @for (c of categories; track c) { <option>{{ c }}</option> }
    </select>
    <p>Selected item: {{ selectedItem() }}</p>
    <button (click)="selectedItem.set('custom')">override</button>
  `,
})
export class Counter {
  count = signal(0);
  double = computed(() => this.count() * 2);

  categories = ['fruit', 'veg'];
  category = signal('fruit');
  // resets to the first item whenever the category changes, but can be set manually
  selectedItem = linkedSignal(() => (this.category() === 'fruit' ? 'apple' : 'carrot'));

  constructor() {
    effect(() => console.log('count changed ->', this.count()));
  }
}
