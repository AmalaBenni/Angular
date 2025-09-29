import { Component } from '@angular/core';
import { CurrencyPipe, NgFor,NgClass } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe,NgClass,NgFor],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
   products = [
    { name: 'Laptop', price: 78000 },
    { name: 'Iphone 14', price: 60000 },
    { name: 'Watch', price: 1500 },
    { name: 'Mouse', price: 1200 }
  ];

  isExpensive(price: number): boolean {
    return price > 5000;
  }

}
