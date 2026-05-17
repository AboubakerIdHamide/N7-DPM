import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title = 'Bienvenue sur notre Application';
  description = 'Application Angular 19 pour apprendre les concepts de base';

  features = [
    { icon: 'bi-lightning-charge', title: 'Rapide', desc: 'Performance optimisée' },
    { icon: 'bi-shield-check', title: 'Sécurisé', desc: 'Protection des données' },
    { icon: 'bi-phone', title: 'Responsive', desc: 'Compatible mobile' }
  ];
}
