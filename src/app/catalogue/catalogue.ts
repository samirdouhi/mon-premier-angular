import { Component, computed, inject, signal } from '@angular/core';
import { Panier } from '../services/panier';
import { ProductCard } from './product-card/product-card';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css',
})
export class Catalogue {

  // INJECTION du service
  panier = inject(Panier);

  products = signal<Product[]>([
    { id: 1, name: 'Clavier mécanique RGB', price: 450, oldPrice: 590, icon: '⌨️', category: 'Accessoires', rating: 5 },
    { id: 2, name: 'Souris sans fil', price: 180, icon: '🖱️', category: 'Accessoires', rating: 4 },
    { id: 3, name: 'Écran 27" 4K', price: 2200, oldPrice: 2690, icon: '🖥️', category: 'Écrans', rating: 5 },
    { id: 4, name: 'Casque Bluetooth', price: 650, icon: '🎧', category: 'Audio', rating: 4 },
    { id: 5, name: 'Ordinateur portable', price: 8500, oldPrice: 9900, icon: '💻', category: 'Ordinateurs', rating: 5 },
    { id: 6, name: 'Webcam Full HD', price: 320, icon: '📷', category: 'Accessoires', rating: 3 },
    { id: 7, name: 'Smartphone 5G', price: 3900, icon: '📱', category: 'Téléphones', rating: 4 },
    { id: 8, name: 'Enceinte portable', price: 540, oldPrice: 690, icon: '🔊', category: 'Audio', rating: 4 },
  ]);

  // Filtre par catégorie
  categorie = signal('Tous');

  categories = computed(() => [
    'Tous',
    ...new Set(this.products().map(p => p.category)),
  ]);

  produitsFiltres = computed(() =>
    this.categorie() === 'Tous'
      ? this.products()
      : this.products().filter(p => p.category === this.categorie())
  );

  // Appelée quand l'ENFANT émet (ajouter)
  ajouterAuPanier(product: Product) {
    this.panier.ajouter(product);
  }
}