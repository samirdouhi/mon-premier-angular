import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Panier {

  produits = signal<Product[]>([]);

  nombre = computed(() => this.produits().length);

  total = computed(() =>
    this.produits().reduce((somme, p) => somme + p.price, 0)
  );

  ajouter(product: Product) {
    this.produits.update(liste => [...liste, product]);
  }

  retirer(index: number) {
    this.produits.update(liste => liste.filter((_, i) => i !== index));
  }

  vider() {
    this.produits.set([]);
  }
}