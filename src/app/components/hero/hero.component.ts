import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html'
})
export class HeroComponent implements OnInit {
  @ViewChild('qrCodeCanvas', { static: true }) qrCodeCanvas!: ElementRef<HTMLCanvasElement>;
  
  protected readonly heroTitle = 'Assurance Automobile de Confiance';
  protected readonly heroSubtitle = 'Protégez votre véhicule avec nos solutions d\'assurance personnalisées et nos tarifs compétitifs';
  
  ngOnInit(): void {
    this.generateQRCode();
  }
  
  private async generateQRCode(): Promise<void> {
    try {
      const qrData = 'https://kdsassur.com/attestation/123456789';
      const canvas = this.qrCodeCanvas.nativeElement;
      
      await QRCode.toCanvas(canvas, qrData, {
        width: 120,
        margin: 2,
        color: {
          dark: '#151C46',
          light: '#FFFFFF'
        }
      });
    } catch (error) {
      console.error('Erreur lors de la génération du QR code:', error);
    }
  }
  
  protected getDevis(): void {
    console.log('Demande de devis');
    // Ici on pourra ajouter une modal ou rediriger vers un formulaire
    alert('Fonctionnalité de devis à implémenter !');
  }
  
  protected souscrire(): void {
    console.log('Souscription');
    // Ici on pourra rediriger vers un formulaire de souscription
    alert('Fonctionnalité de souscription à implémenter !');
  }
}