import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductService } from '../service/product';
import { Product } from '../service/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrls:['/product-list.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  searchCategory: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts() {
    this.productService.getProducts().subscribe((res) => {
      this.products = res;
    });
  }

  search() {
    const category = this.searchCategory.trim();
    if (!category) {
      this.getAllProducts();
    } else {
      this.productService.searchByCategory(category).subscribe((res) => {
        this.products = res;
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.getAllProducts();
      });
    }
  }
}