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
  searchKeyword: string = '';

  // Formulaire pour nouveau produit
  newProduct = {
    name: '',
    price: 0,
    selected: false
  };

  // Injection de dépendance via le constructeur
  constructor(private productService: ProductService) {
    console.log('ProductsComponent créé');
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  // Charger les produits depuis le service
  loadProducts(): void {
    this.products = this.productService.getAllProducts();
  }

  // Supprimer un produit
  handleDelete(product: Product): void {
    if (confirm(`Voulez-vous vraiment supprimer "${product.name}"?`)) {
      this.productService.deleteProduct(product.id);
      this.loadProducts();
    }
  }

  // Basculer la sélection
  toggleSelect(product: Product): void {
    this.productService.toggleProductSelection(product.id);
  }

  // Ajouter un nouveau produit
  handleAddProduct(): void {
    if (this.newProduct.name && this.newProduct.price > 0) {
      this.productService.addProduct(this.newProduct);
      // Réinitialiser le formulaire
      this.newProduct = { name: '', price: 0, selected: false };
      this.loadProducts();
    }
  }

  // Rechercher des produits
  handleSearch(): void {
    if (this.searchKeyword.trim()) {
      this.products = this.productService.searchProducts(this.searchKeyword);
    } else {
      this.loadProducts();
    }
  }

  // Compter les produits sélectionnés
  getSelectedCount(): number {
    return this.products.filter(p => p.selected).length;
  }

  // Calculer le total des prix
  getTotalPrice(): number {
    return this.products.reduce((sum, p) => sum + p.price, 0);
  }
}
