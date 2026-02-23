import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  name: string;
  price: string;
  image: string;
  sizeEU: string;
  sizeUS: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items = signal<CartItem[]>([]);

  items = this._items.asReadonly();

  totalCount = computed(() =>
    this._items().reduce((sum, i) => sum + i.quantity, 0)
  );

  addItem(item: CartItem) {
    this._items.update(items => {
      const existing = items.find(
        i => i.name === item.name && i.sizeEU === item.sizeEU
      );
      if (existing) {
        return items.map(i =>
          i === existing ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { ...item, quantity: 1 }];
    });
  }

  removeItem(index: number) {
    this._items.update(items => items.filter((_, i) => i !== index));
  }

  updateQuantity(index: number, delta: number) {
    this._items.update(items =>
      items
        .map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  clearCart() {
    this._items.set([]);
  }

  getTotal(): string {
    const total = this._items().reduce((sum, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return sum + price * item.quantity;
    }, 0);
    return `$${total.toFixed(2)}`;
  }
}