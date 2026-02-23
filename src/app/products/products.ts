import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  imports: [CommonModule],
  styleUrls: ['./products.css'],
  standalone: true
})
export class ProductsComponent {

  outOfStockProduct: string | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    console.log('Sales:', this.salesProducts);
    console.log('Men:', this.menProducts);
    console.log('Women:', this.womenProducts);
  }

  onProductClick(shoe: any) {
  if (!shoe.inStock) {
    this.outOfStockProduct = shoe.name;
  } else {
    this.router.navigate(['/product', encodeURIComponent(shoe.name)]);
  }
}

  closeModal() {
    this.outOfStockProduct = null;
  }

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  }

  scrollLeft(grid: HTMLElement) {
    grid.scrollBy({ left: -270, behavior: 'smooth' });
  }

  scrollRight(grid: HTMLElement) {
    grid.scrollBy({ left: 270, behavior: 'smooth' });
  }

  salesProducts = [
    { name: 'Abibas Forum Low', price: '$110', inStock: true, image: 'Abibas-Forum-Low-W.avif' },
    { name: 'Abibas Ultraboost 22', price: '$190', inStock: true, image: 'Abibas-Ultraboost-22.webp' },
    { name: 'Abibas Ozweego', price: '$130', inStock: true, image: 'Abibas-Ozweego.avif' },
    { name: 'Abibas XPLR', price: '$120', inStock: true, image: 'Abibas-XPLR.avif' },
    { name: 'Abibas Stan Smith', price: '$85', inStock: true, image: 'Abibas-Stan-Smith.avif' },
    { name: 'Abibas NMDV3', price: '$140', inStock: true, image: 'Abibas-NMD_V3.avif' },
    { name: 'Abibas 4DFWD', price: '$180', inStock: true, image: 'Abibas-4DFWD.avif' },
    { name: 'Abibas Alphabounce W', price: '$150', inStock: true, image: 'Abibas-Alphabounce-W.avif' },
    { name: 'Abibas ZX 2K Boost W', price: '$140', inStock: true, image: 'Abibas-ZX-2K-Boost-W.avif' }
  ];

  menProducts = [
    { name: 'Abibas 4DFWD', price: '$180', inStock: true, image: 'Abibas-4DFWD.avif' },
    { name: 'Abibas Alphabounce Beyond', price: '$150', inStock: true, image: 'Abibas-Alphabounce-Beyond.webp' },
    { name: 'Abibas Dame 8', price: '$160', inStock: true, image: 'Abibas-Dame-8.webp' },
    { name: 'Abibas Forum High', price: '$120', inStock: false, image: 'Abibas-Forum-High.avif' },
    { name: 'Abibas Harden Vol. 6', price: '$170', inStock: true, image: 'Abibas-Harden-Vol.-6.webp' },
    { name: 'Abibas NMDV3', price: '$140', inStock: true, image: 'Abibas-NMD_V3.avif' },
    { name: 'Abibas Ozweego', price: '$130', inStock: true, image: 'Abibas-Ozweego.avif' },
    { name: 'Abibas Pro Boost', price: '$150', inStock: true, image: 'Abibas-Pro-Boost.webp' },
    { name: 'Abibas Stan Smith', price: '$85', inStock: true, image: 'Abibas-Stan-Smith.avif' },
    { name: 'Abibas Superstar', price: '$90', inStock: true, image: 'Abibas-Superstar.webp' },
    { name: 'Abibas Ultraboost 22', price: '$190', inStock: true, image: 'Abibas-Ultraboost-22.webp' },
    { name: 'Abibas ZX 750', price: '$140', inStock: false, image: 'Abibas-ZX-750.webp' }
  ];

  womenProducts = [
    { name: 'Abibas 4D Run 1.0 W', price: '$180', inStock: true, image: 'Abibas-4D-Run-1.0-W.webp' },
    { name: 'Abibas Alphabounce W', price: '$150', inStock: true, image: 'Abibas-Alphabounce-W.avif' },
    { name: 'Abibas Edge Lux', price: '$160', inStock: true, image: 'Abibas-Edge-Lux.webp' },
    { name: 'Abibas Forum Low W', price: '$110', inStock: false, image: 'Abibas-Forum-Low-W.avif' },
    { name: 'Abibas NMDR1 W', price: '$150', inStock: true, image: 'Abibas-NMD_R1-W.avif' },
    { name: 'Abibas Pureboost', price: '$130', inStock: true, image: 'Abibas-Pureboost.avif' },
    { name: 'Abibas Rockadia', price: '$120', inStock: false, image: 'Abibas-Rockadia.webp' },
    { name: 'Abibas Stan Smith W', price: '$85', inStock: true, image: 'Abibas-Stan-Smith-W.avif' },
    { name: 'Abibas Superstar W', price: '$90', inStock: false, image: 'Abibas-Superstar-W.webp' },
    { name: 'Abibas Ultraboost 22 W', price: '$190', inStock: false, image: 'Abibas-Ultraboost-22-W.webp' },
    { name: 'Abibas XPLR', price: '$120', inStock: false, image: 'Abibas-XPLR.avif' },
    { name: 'Abibas ZX 2K Boost W', price: '$140', inStock: true, image: 'Abibas-ZX-2K-Boost-W.avif' }
  ];


  selectedProduct: any = null;

  openProductModal(product: any) {
    this.selectedProduct = product;
  }
}