import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

  ngOnInit(): void {
    // Initialisation des produits (plus tard via un Service)
    this.products = [
      { id: 1, name: 'Ordinateur', price: 1300, selected: true },
      { id: 2, name: 'Imprimante', price: 400, selected: false },
      { id: 3, name: 'Smartphone', price: 900, selected: true }
    ];
  }

  // Méthode pour supprimer un produit
  handleDelete(product: any): void {
    if (confirm('Voulez-vous vraiment supprimer ce produit?')) {
      this.products = this.products.filter(p => p.id !== product.id);
    }
  }

  // Méthode pour basculer la sélection
  toggleSelect(product: any): void {
    product.selected = !product.selected;
  }
}
