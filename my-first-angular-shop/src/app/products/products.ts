import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  imports: [CommonModule], // add ProductModalComponent if used
  styleUrls: ['./products.css'],
  standalone: true
})


export class ProductsComponent {

  ngOnInit() {
  console.log('Sales:', this.salesProducts);
  console.log('Men:', this.menProducts);
  console.log('Women:', this.womenProducts);
}

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollLeft(grid: HTMLElement) {
    grid.scrollBy({ left: -270, behavior: 'smooth' });
  }

  scrollRight(grid: HTMLElement) {
    grid.scrollBy({ left: 270, behavior: 'smooth' });
  }


  salesProducts = [
    { name: 'Abibas Forum Low', price: '$110', inStock: true},
    { name: 'Abibas Ultraboost 22', price: '$190', inStock:true },
    { name: 'Abibas Ozweego', price: '$130', inStock: true },
    { name: 'Abibas XPLR', price: '$120', inStock: true }
  ];

  menProducts = [
    { name: 'Abibas 4DFWD', price: '$180', inStock: true },
    { name: 'Abibas Alphabounce Beyond', price: '$150', inStock: true },
    { name: 'Abibas Dame 8', price: '$160', inStock: true },
    { name: 'Abibas Forum High', price: '$120', inStock: false },
    { name: 'Abibas Harden Vol. 6', price: '$170', inStock: true },
    { name: 'Abibas NMD_V3', price: '$140', inStock: true },
    { name: 'Abibas Ozweego', price: '$130', inStock: true },
    { name: 'Abibas Pro Boost', price: '$150', inStock: true},
    { name: 'Abibas Stan Smith', price: '$85', inStock: true },
    { name: 'Abibas Superstar', price: '$90', inStock: true },
    { name: 'Abibas Ultraboost 22', price: '$190', inStock: true },
    { name: 'Abibas ZX 750', price: '$140', inStock: false }
  ];

  womenProducts = [
    { name: 'Abibas 4D Run 1.0 W', price: '$180', inStock: true },
    { name: 'Abibas Alphabounce W', price: '$150', inStock: true },
    { name: 'Abibas Edge Lux', price: '$160', inStock: true },
    { name: 'Abibas Forum Low W', price: '$110', inStock: false },
    { name: 'Abibas NMD_R1 W', price: '$150', inStock: true },
    { name: 'Abibas Pureboost', price: '$130', inStock: true },
    { name: 'Abibas Rockadia', price: '$120', inStock: false },
    { name: 'Abibas Stan Smith W', price: '$85', inStock: true },
    { name: 'Abibas Superstar W', price: '$90', inStock: false },
    { name: 'Abibas Ultraboost 22 W', price: '$190', inStock: false },
    { name: 'Abibas XPLR', price: '$120', inStock: false },
    { name: 'Abibas ZX 2K Boost W', price: '$140', inStock: true }
  ];

  // For modal (if you have it)
  selectedProduct: any = null;

  openProductModal(product: any) {
    this.selectedProduct = product;
  }
}