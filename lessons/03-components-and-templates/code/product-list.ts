import { Component, computed, signal } from '@angular/core';
import { Product, ProductCard } from './product-card';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard],
  template: `
    <input placeholder="Search…" (input)="query.set($any($event.target).value)" />
    <p>{{ visible().length }} product(s) · cart: {{ cart().length }}</p>

    @for (p of visible(); track p.id) {
      <app-product-card [product]="p" (addToCart)="add($event)" />
    } @empty {
      <p>No products match your search.</p>
    }
  `,
})
export class ProductList {
  products = signal<Product[]>([
    { id: 1, name: 'Keyboard', price: 49, inStock: true },
    { id: 2, name: 'Monitor', price: 199, inStock: true },
    { id: 3, name: 'Webcam', price: 79, inStock: false },
  ]);
  query = signal('');
  cart = signal<Product[]>([]);

  visible = computed(() =>
    this.products().filter(p => p.name.toLowerCase().includes(this.query().toLowerCase())),
  );

  add(p: Product) {
    this.cart.update(c => [...c, p]);
  }
}
