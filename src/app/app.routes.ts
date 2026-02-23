import { Routes } from '@angular/router';
import { ProductsComponent } from './products/products';
import { ProductDetailComponent } from './product-detail/product-detail';
import { CartComponent } from './cart/cart';

export const routes: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'product/:name', component: ProductDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' }
];