import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product';
import { Product } from '../service/product';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-form.html',
  styleUrls:['./product-form.css']
})
export class ProductFormComponent implements OnInit {
  product: Product = { name: '', category: '', price: 0, stockQuantity: 0 };
  isEdit: boolean = false;  // edit or create 

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id']; //check 
    if (id) {
      this.isEdit = true;
      this.productService.getProductById(+id).subscribe((res) => {
        this.product = res;
      });
    }
  }

  save() {
    if (this.isEdit && this.product.id) {
      this.productService.updateProduct(this.product.id, this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.addProduct(this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}