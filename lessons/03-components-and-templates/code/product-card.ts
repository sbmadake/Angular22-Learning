import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  template: `
    <article [class.out]="!product().inStock">
      <h3>{{ product().name }}</h3>
      <p>{{ product().price | currency }}</p>
      @if (product().inStock) {
        <button (click)="addToCart.emit(product())">Add to cart</button>
      } @else {
        <em>Out of stock</em>
      }
    </article>
  `,
  styles: `
    article { border: 1px solid #ccc; padding: 1rem; border-radius: 8px; }
    .out { opacity: .5; }
  `,
})
export class ProductCard {
  product = input.required<Product>();
  addToCart = output<Product>();
}
