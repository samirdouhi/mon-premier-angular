import { Component, inject } from '@angular/core';
import { Panier } from '../services/panier';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  // 👉 Le header injecte LE MÊME panier que le catalogue
  panier = inject(Panier);
}