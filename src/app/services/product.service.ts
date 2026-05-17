import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'  // Service disponible dans toute l'application
})
export class ProductService {
  // Données des produits (simulées - plus tard via HTTP)
  private products: Product[] = [
    { id: 1, name: 'Ordinateur', price: 1300, selected: true },
    { id: 2, name: 'Imprimante', price: 400, selected: false },
    { id: 3, name: 'Smartphone', price: 900, selected: true },
    { id: 4, name: 'Tablette', price: 650, selected: false },
    { id: 5, name: 'Clavier', price: 80, selected: true }
  ];

  // Compteur pour les nouveaux IDs
  private nextId = 6;

  constructor() {
    console.log('ProductService instancié');
  }

  // READ - Récupérer tous les produits
  getAllProducts(): Product[] {
    return this.products;
  }

  // READ - Récupérer un produit par ID
  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  // CREATE - Ajouter un nouveau produit
  addProduct(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: this.nextId++
    };
    this.products.push(newProduct);
    return newProduct;
  }

  // UPDATE - Mettre à jour un produit
  updateProduct(product: Product): void {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      this.products[index] = product;
    }
  }

  // DELETE - Supprimer un produit
  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  // Toggle sélection d'un produit
  toggleProductSelection(id: number): void {
    const product = this.products.find(p => p.id === id);
    if (product) {
      product.selected = !product.selected;
    }
  }

  // Récupérer les produits sélectionnés
  getSelectedProducts(): Product[] {
    return this.products.filter(p => p.selected);
  }

  // Rechercher des produits par nom
  searchProducts(keyword: string): Product[] {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }
}
