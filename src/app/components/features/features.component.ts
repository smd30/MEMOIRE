import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css'
})
export class FeaturesComponent {
  features = [
    {
      icon: 'fas fa-shield-alt',
      color: '#0066cc',
      title: 'Protection Complète',
      description: 'Couverture étendue pour tous types de risques'
    },
    {
      icon: 'fas fa-euro-sign',
      color: '#ff6b35',
      title: 'Tarifs Compétitifs',
      description: 'Les meilleurs prix du marché garantis'
    },
    {
      icon: 'fas fa-headset',
      color: '#28a745',
      title: 'Service 24/7',
      description: 'Assistance disponible à tout moment'
    }
  ];
}
