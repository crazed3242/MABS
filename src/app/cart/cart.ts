import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent {
  cartService = inject(CartService);
  private router = inject(Router);

  orderSuccess = false;
  selectedPayment = '';
  paymentError = false;

  paymentMethods = [
    { id: 'visa', label: 'Visa', icon: 'fa-cc-visa' },
    { id: 'mastercard', label: 'Mastercard', icon: 'fa-cc-mastercard' },
    { id: 'paypal', label: 'PayPal', icon: 'fa-cc-paypal' },
    { id: 'amex', label: 'Amex', icon: 'fa-cc-amex' },
    { id: 'discover', label: 'Discover', icon: 'fa-cc-discover' },
  ];

  selectPayment(id: string) {
    this.selectedPayment = id;
    this.paymentError = false;
  }

  goBack() {
    this.router.navigate(['/']);
  }

  continueShopping(item: any) {
    this.router.navigate(['/product', encodeURIComponent(item.name)]);
  }

  placeOrder() {
    if (!this.selectedPayment) {
      this.paymentError = true;
      return;
    }
    this.orderSuccess = true;
    this.cartService.clearCart();
    setTimeout(() => {
      this.orderSuccess = false;
      this.router.navigate(['/']);
    }, 3000);
  }
}