import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { SinistreService, Sinistre, SinistreRequest, SinistreStats } from '../../services/sinistre';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sinistres',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './sinistres.html',
  styleUrl: './sinistres.css'
})
export class SinistresComponent implements OnInit {
  sinistres: Sinistre[] = [];
  loading = false;
  error = '';
  selectedSinistre: Sinistre | null = null;
  showDeclareModal = false;
  showDetailsModal = false;
  showEditModal = false;

  // Filtres
  statusFilter = '';
  typeFilter = '';
  searchTerm = '';

  // Statistiques
  stats: SinistreStats | null = null;

  // Formulaire de déclaration
  declareForm: SinistreRequest = {
    contract_id: 0,
    type: 'collision',
    incident_date: '',
    location: '',
    description: '',
    estimated_damage: 0
  };

  // Données pour les formulaires
  contracts: any[] = [];

  // Types de sinistres
  typesSinistre = [
    { value: 'collision', label: 'Collision' },
    { value: 'vol', label: 'Vol' },
    { value: 'incendie', label: 'Incendie' },
    { value: 'bris', label: 'Bris' },
    { value: 'autre', label: 'Autre' }
  ];

  constructor(
    private router: Router,
    private sinistreService: SinistreService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    this.loadSinistres();
    this.loadStats();
    this.loadFormData();
  }

  loadSinistres(): void {
    this.loading = true;
    this.error = '';

    const filters: any = {};
    if (this.statusFilter) filters.status = this.statusFilter;
    if (this.typeFilter) filters.type = this.typeFilter;
    if (this.searchTerm) filters.search = this.searchTerm;

    this.sinistreService.getSinistres(filters).subscribe({
      next: (response) => {
        if (response.success) {
          this.sinistres = response.data;
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des sinistres';
        console.error('Erreur:', err);
        this.loadMockData();
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  loadStats(): void {
    this.sinistreService.getSinistreStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.stats = response.data;
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des statistiques:', err);
      }
    });
  }

  loadFormData(): void {
    // Charger les contrats de l'utilisateur
    // Pour l'instant, on utilise des données mock
    this.contracts = [
      { id: 1, contract_number: 'CTR-2024-001', vehicle: { brand: 'Renault', model: 'Clio', plate_number: 'AB-123-CD' } },
      { id: 2, contract_number: 'CTR-2024-002', vehicle: { brand: 'Peugeot', model: '208', plate_number: 'EF-456-GH' } }
    ];
  }

  loadMockData(): void {
    this.sinistres = [
      {
        id: 1,
        sinistre_number: 'SIN-2024-0001',
        user_id: 1,
        contract_id: 1,
        type: 'collision',
        incident_date: '2024-01-15',
        location: 'Rue de la Paix, Paris',
        description: 'Collision avec un autre véhicule à un carrefour. Dommages à l\'avant droit du véhicule.',
        estimated_damage: 2500,
        status: 'nouveau',
        contract: { contract_number: 'CTR-2024-001' },
        created_at: '2024-01-15T14:30:00Z',
        updated_at: '2024-01-15T14:30:00Z'
      },
      {
        id: 2,
        sinistre_number: 'SIN-2024-0002',
        user_id: 1,
        contract_id: 1,
        type: 'vol',
        incident_date: '2024-02-20',
        location: 'Parking Centre Commercial, Lyon',
        description: 'Vol du véhicule dans un parking. Le véhicule a été retrouvé 3 jours plus tard.',
        estimated_damage: 800,
        status: 'valide',
        manager_notes: 'Véhicule retrouvé en bon état. Indemnisation accordée.',
        contract: { contract_number: 'CTR-2024-001' },
        created_at: '2024-02-20T09:15:00Z',
        updated_at: '2024-03-01T10:00:00Z'
      }
    ];
  }

  getSinistresFiltres(): Sinistre[] {
    let filtered = this.sinistres;

    if (this.statusFilter) {
      filtered = filtered.filter(s => s.status === this.statusFilter);
    }

    if (this.typeFilter) {
      filtered = filtered.filter(s => s.type === this.typeFilter);
    }

    if (this.searchTerm) {
      const search = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s => 
        s.sinistre_number.toLowerCase().includes(search) ||
        s.location.toLowerCase().includes(search) ||
        s.description.toLowerCase().includes(search)
      );
    }

    return filtered;
  }

  // Méthodes pour les modals
  showDeclareSinistre(): void {
    this.declareForm = {
      contract_id: 0,
      type: 'collision',
      incident_date: '',
      location: '',
      description: '',
      estimated_damage: 0
    };
    this.showDeclareModal = true;
  }

  showSinistreDetails(sinistre: Sinistre): void {
    this.selectedSinistre = sinistre;
    this.showDetailsModal = true;
  }

  showEditSinistre(sinistre: Sinistre): void {
    this.selectedSinistre = sinistre;
    this.declareForm = {
      contract_id: sinistre.contract_id,
      type: sinistre.type,
      incident_date: sinistre.incident_date,
      location: sinistre.location,
      description: sinistre.description,
      estimated_damage: sinistre.estimated_damage
    };
    this.showEditModal = true;
  }

  // Actions
  declareSinistre(): void {
    if (!this.declareForm.contract_id) {
      this.error = 'Veuillez sélectionner un contrat';
      return;
    }

    this.loading = true;
    this.sinistreService.createSinistre(this.declareForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showDeclareModal = false;
          this.loadSinistres();
          this.loadStats();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la déclaration du sinistre';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  updateSinistre(): void {
    if (!this.selectedSinistre) return;

    this.loading = true;
    this.sinistreService.updateSinistre(this.selectedSinistre.id, this.declareForm).subscribe({
      next: (response) => {
        if (response.success) {
          this.showEditModal = false;
          this.loadSinistres();
          this.error = '';
        } else {
          this.error = response.message;
        }
      },
      error: (err) => {
        this.error = 'Erreur lors de la mise à jour du sinistre';
        console.error('Erreur:', err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  deleteSinistre(sinistre: Sinistre): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce sinistre ?')) {
      this.loading = true;
      this.sinistreService.deleteSinistre(sinistre.id).subscribe({
        next: (response) => {
          if (response.success) {
            this.loadSinistres();
            this.loadStats();
            this.error = '';
          } else {
            this.error = response.message;
          }
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression du sinistre';
          console.error('Erreur:', err);
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  // Méthodes utilitaires
  getStatutClass(statut: string): string {
    return this.sinistreService.getStatutClass(statut);
  }

  getStatutText(statut: string): string {
    return this.sinistreService.getStatutText(statut);
  }

  getTypeSinistreText(type: string): string {
    return this.sinistreService.getTypeSinistreText(type);
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR');
  }

  formatCurrency(amount: number | undefined): string {
    if (!amount) return '0,00 €';
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  }

  // Fermeture des modals
  closeModals(): void {
    this.showDeclareModal = false;
    this.showDetailsModal = false;
    this.showEditModal = false;
    this.selectedSinistre = null;
    this.error = '';
  }
}
