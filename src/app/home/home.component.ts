import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title = 'Bienvenue';
  description = 'Application de gestion des produits avec Angular 19';

  features = [
    { icon: 'bi-lightning-charge', title: 'Rapide', desc: 'Performance optimisée' },
    { icon: 'bi-shield-check', title: 'Sécurisé', desc: 'Protection des données' },
    { icon: 'bi-phone', title: 'Responsive', desc: 'Compatible mobile' }
  ];
}
