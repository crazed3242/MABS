import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService, CartItem } from '../cart.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  product: any = null;
  selectedSizeEU = '';
  selectedSizeUS = '';
  addedToCart = false;
  sizeError = false;

  sizePairs = [
    { eu: '36', us: '4' },
    { eu: '37', us: '5' },
    { eu: '38', us: '6' },
    { eu: '39', us: '7' },
    { eu: '40', us: '8' },
    { eu: '41', us: '9' },
    { eu: '42', us: '10' },
    { eu: '43', us: '11' },
    { eu: '44', us: '12' },
    { eu: '45', us: '13' },
  ];

  allProducts: any[] = [
    { name: 'Abibas Forum Low', price: '$110', inStock: true, image: 'Abibas-Forum-Low-W.avif' },
    { name: 'Abibas Ultraboost 22', price: '$190', inStock: true, image: 'Abibas-Ultraboost-22.webp' },
    { name: 'Abibas Ozweego', price: '$130', inStock: true, image: 'Abibas-Ozweego.avif' },
    { name: 'Abibas XPLR', price: '$120', inStock: true, image: 'Abibas-XPLR.avif' },
    { name: 'Abibas Stan Smith', price: '$85', inStock: true, image: 'Abibas-Stan-Smith.avif' },
    { name: 'Abibas NMDV3', price: '$140', inStock: true, image: 'Abibas-NMD_V3.avif' },
    { name: 'Abibas 4DFWD', price: '$180', inStock: true, image: 'Abibas-4DFWD.avif' },
    { name: 'Abibas Alphabounce W', price: '$150', inStock: true, image: 'Abibas-Alphabounce-W.avif' },
    { name: 'Abibas ZX 2K Boost W', price: '$140', inStock: true, image: 'Abibas-ZX-2K-Boost-W.avif' },
    { name: 'Abibas Alphabounce Beyond', price: '$150', inStock: true, image: 'Abibas-Alphabounce-Beyond.webp' },
    { name: 'Abibas Dame 8', price: '$160', inStock: true, image: 'Abibas-Dame-8.webp' },
    { name: 'Abibas Forum High', price: '$120', inStock: false, image: 'Abibas-Forum-High.avif' },
    { name: 'Abibas Harden Vol. 6', price: '$170', inStock: true, image: 'Abibas-Harden-Vol.-6.webp' },
    { name: 'Abibas Pro Boost', price: '$150', inStock: true, image: 'Abibas-Pro-Boost.webp' },
    { name: 'Abibas Superstar', price: '$90', inStock: true, image: 'Abibas-Superstar.webp' },
    { name: 'Abibas ZX 750', price: '$140', inStock: false, image: 'Abibas-ZX-750.webp' },
    { name: 'Abibas 4D Run 1.0 W', price: '$180', inStock: true, image: 'Abibas-4D-Run-1.0-W.webp' },
    { name: 'Abibas Edge Lux', price: '$160', inStock: true, image: 'Abibas-Edge-Lux.webp' },
    { name: 'Abibas Forum Low W', price: '$110', inStock: false, image: 'Abibas-Forum-Low-W.avif' },
    { name: 'Abibas NMDR1 W', price: '$150', inStock: true, image: 'Abibas-NMD_R1-W.avif' },
    { name: 'Abibas Pureboost', price: '$130', inStock: true, image: 'Abibas-Pureboost.avif' },
    { name: 'Abibas Rockadia', price: '$120', inStock: false, image: 'Abibas-Rockadia.webp' },
    { name: 'Abibas Stan Smith W', price: '$85', inStock: true, image: 'Abibas-Stan-Smith-W.avif' },
    { name: 'Abibas Superstar W', price: '$90', inStock: false, image: 'Abibas-Superstar-W.webp' },
    { name: 'Abibas Ultraboost 22 W', price: '$190', inStock: false, image: 'Abibas-Ultraboost-22-W.webp' },
  ];

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const raw = params.get('name') ?? '';
      const name = decodeURIComponent(raw);
      this.product = this.allProducts.find(p => p.name === name) ?? null;
      if (!this.product) this.router.navigate(['/']);
    });
  }

  selectSize(pair: { eu: string; us: string }) {
    this.selectedSizeEU = pair.eu;
    this.selectedSizeUS = pair.us;
    this.sizeError = false;
  }

  addToCart() {
    if (!this.selectedSizeEU) { this.sizeError = true; return; }
    const item: CartItem = {
      name: this.product.name,
      price: this.product.price,
      image: this.product.image,
      sizeEU: this.selectedSizeEU,
      sizeUS: this.selectedSizeUS,
      quantity: 1
    };
    this.cartService.addItem(item);
    this.addedToCart = true;
    setTimeout(() => this.addedToCart = false, 2000);
  }

  checkout() {
    if (!this.selectedSizeEU) { this.sizeError = true; return; }
    const item: CartItem = {
      name: this.product.name,
      price: this.product.price,
      image: this.product.image,
      sizeEU: this.selectedSizeEU,
      sizeUS: this.selectedSizeUS,
      quantity: 1
    };
    this.cartService.addItem(item);
    this.router.navigate(['/cart']);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}