import { TestBed } from '@angular/core/testing';
import { ProductCard } from '../../03-components-and-templates/code/product-card';

describe('ProductCard', () => {
  function create(inStock: boolean) {
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', { id: 1, name: 'Pen', price: 2, inStock });
    return fixture;
  }

  it('shows the button when in stock', async () => {
    const fixture = create(true);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('button')).not.toBeNull();
  });

  it('shows "Out of stock" otherwise', async () => {
    const fixture = create(false);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Out of stock');
  });
});
