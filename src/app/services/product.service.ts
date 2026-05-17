import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:8084/products';
  private mode: 'http' | 'local' = 'http';
  private localProducts: Product[] = [
    { id: 1, name: 'Ordinateur', price: 1300, selected: true },
    { id: 2, name: 'Imprimante', price: 400, selected: false },
    { id: 3, name: 'Smartphone', price: 900, selected: true },
    { id: 4, name: 'Tablette', price: 650, selected: false },
    { id: 5, name: 'Clavier', price: 80, selected: true }
  ];
  private nextId = 6;

  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    if (this.mode === 'http') {
      return this.http.get<Product[]>(this.apiUrl).pipe(
        catchError(() => of(this.localProducts))
      );
    }
    return of(this.localProducts);
  }

  getProductById(id: number): Observable<Product | undefined> {
    if (this.mode === 'http') {
      return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
        catchError(() => of(this.localProducts.find(p => p.id === id)))
      );
    }
    return of(this.localProducts.find(p => p.id === id));
  }

  addProduct(product: Omit<Product, 'id'>): Observable<Product> {
    if (this.mode === 'http') {
      return this.http.post<Product>(this.apiUrl, product).pipe(
        catchError(() => {
          const newProduct: Product = { ...product, id: this.nextId++ };
          this.localProducts.push(newProduct);
          return of(newProduct);
        })
      );
    }
    const newProduct: Product = { ...product, id: this.nextId++ };
    this.localProducts.push(newProduct);
    return of(newProduct);
  }

  updateProduct(product: Product): Observable<Product> {
    if (this.mode === 'http') {
      return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product).pipe(
        catchError(() => {
          const index = this.localProducts.findIndex(p => p.id === product.id);
          if (index !== -1) this.localProducts[index] = product;
          return of(product);
        })
      );
    }
    const index = this.localProducts.findIndex(p => p.id === product.id);
    if (index !== -1) this.localProducts[index] = product;
    return of(product);
  }

  deleteProduct(id: number): Observable<void> {
    if (this.mode === 'http') {
      return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
        catchError(() => {
          this.localProducts = this.localProducts.filter(p => p.id !== id);
          return of(undefined);
        })
      );
    }
    this.localProducts = this.localProducts.filter(p => p.id !== id);
    return of(undefined);
  }

  toggleProductSelection(id: number): Observable<Product | undefined> {
    const product = this.localProducts.find(p => p.id === id);
    if (product) {
      product.selected = !product.selected;
      if (this.mode === 'http') return this.updateProduct(product);
    }
    return of(product);
  }

  searchProducts(keyword: string): Observable<Product[]> {
    if (this.mode === 'http') return this.getAllProducts();
    return of(this.localProducts.filter(p =>
      p.name.toLowerCase().includes(keyword.toLowerCase())
    ));
  }

  setMode(mode: 'http' | 'local'): void {
    this.mode = mode;
  }

  getMode(): string {
    return this.mode;
  }

  getApiUrl(): string {
    return this.apiUrl;
  }
}
