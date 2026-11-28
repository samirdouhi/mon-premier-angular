export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;   // ancien prix (optionnel) → affiche une promo
  icon: string;        // emoji affiché sur la carte
  image?: string;      // photo (optionnelle) → remplace l'emoji
  category: string;
  rating: number;      // note sur 5
}