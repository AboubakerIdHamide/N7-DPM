import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  searchKeyword = '';
  loading = false;
  errorMessage = '';
  newProduct = { name: '', price: 0, selected: false };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Erreur lors du chargement des produits';
        this.loading = false;
      }
    });
  }

  handleDelete(product: Product): void {
    if (confirm(`Supprimer "${product.name}"?`)) {
      this.productService.deleteProduct(product.id).subscribe({
        next: () => this.loadProducts(),
        error: () => this.errorMessage = 'Erreur lors de la suppression'
      });
    }
  }

  toggleSelect(product: Product): void {
    this.productService.toggleProductSelection(product.id).subscribe();
  }

  handleAddProduct(): void {
    if (this.newProduct.name && this.newProduct.price > 0) {
      this.productService.addProduct(this.newProduct).subscribe({
        next: () => {
          this.newProduct = { name: '', price: 0, selected: false };
          this.loadProducts();
        },
        error: () => this.errorMessage = 'Erreur lors de l\'ajout'
      });
    }
  }

  handleSearch(): void {
    if (this.searchKeyword.trim()) {
      this.productService.searchProducts(this.searchKeyword).subscribe({
        next: (data) => {
          this.products = data.filter(p =>
            p.name.toLowerCase().includes(this.searchKeyword.toLowerCase())
          );
        }
      });
    } else {
      this.loadProducts();
    }
  }

  getSelectedCount(): number {
    return this.products.filter(p => p.selected).length;
  }

  getTotalPrice(): number {
    return this.products.reduce((sum, p) => sum + p.price, 0);
  }

  getServiceMode(): string {
    return this.productService.getMode();
  }

  getApiUrl(): string {
    return this.productService.getApiUrl();
  }
}
