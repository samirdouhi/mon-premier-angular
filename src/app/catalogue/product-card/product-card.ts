import { Component, input, output, signal } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {

  // INPUT : le parent me donne un produit
  product = input.required<Product>();

  // OUTPUT : je préviens le parent
  ajouter = output<Product>();

  // État interne de la carte
  ajoute = signal(false);    // affiche « Ajouté ✓ » pendant un instant
  favori = signal(false);    // cœur rempli ou vide
  etoiles = [1, 2, 3, 4, 5];

  onAjouter() {
    this.ajouter.emit(this.product());
    this.ajoute.set(true);
    setTimeout(() => this.ajoute.set(false), 1200);
  }

  toggleFavori() {
    this.favori.update(v => !v);
  }
}