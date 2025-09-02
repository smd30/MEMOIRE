import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { VehicleService, Vehicle } from '../../services/vehicle.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './vehicles.html'
})
export class VehiclesComponent implements OnInit {
  vehicles: Vehicle[] = [];
  showAddForm = false;
  loading = false;
  error = '';
  
  newVehicle: Vehicle = {
    plate_number: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    power_fiscal: 0,
    category: 'Voiture particulière',
    fuel_type: 'Essence',
    color: '',
    mileage: 0
  };

  carburantOptions = ['Essence', 'Diesel', 'Électrique', 'Hybride', 'GPL'];
  categoryOptions = ['Voiture particulière', 'Moto', 'Camion', 'Bus', 'Autre'];
  
  constructor(
    private router: Router,
    private vehicleService: VehicleService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Vérifier si l'utilisateur est connecté
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading = true;
    this.error = '';
    
    this.vehicleService.getVehicles().subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success && response.data) {
          this.vehicles = response.data;
        } else {
          this.error = response.message || 'Erreur lors du chargement des véhicules';
        }
      },
      error: (error) => {
        this.loading = false;
        console.error('Erreur API:', error);
        this.error = 'Erreur de connexion au serveur';
        
        // Fallback vers les données simulées si l'API n'est pas disponible
        this.loadMockData();
      }
    });
  }

  loadMockData(): void {
    this.vehicles = [
      {
        id: 1,
        plate_number: 'DK 1234 AA',
        brand: 'Renault',
        model: 'Clio',
        year: 2020,
        power_fiscal: 5,
        category: 'Voiture particulière',
        fuel_type: 'Essence',
        color: 'Blanc',
        mileage: 15000
      },
      {
        id: 2,
        plate_number: 'DK 5678 BB',
        brand: 'Peugeot',
        model: '208',
        year: 2019,
        power_fiscal: 6,
        category: 'Voiture particulière',
        fuel_type: 'Diesel',
        color: 'Gris',
        mileage: 25000
      }
    ];
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.newVehicle = {
      plate_number: '',
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      power_fiscal: 0,
      category: 'Voiture particulière',
      fuel_type: 'Essence',
      color: '',
      mileage: 0
    };
  }

  addVehicle(): void {
    if (this.validateForm()) {
      this.loading = true;
      this.error = '';
      
      this.vehicleService.createVehicle(this.newVehicle).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success && response.data) {
            this.vehicles.push(response.data);
            this.showAddForm = false;
            this.resetForm();
            alert('Véhicule ajouté avec succès !');
          } else {
            this.error = response.message || 'Erreur lors de l\'ajout du véhicule';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Erreur API:', error);
          this.error = 'Erreur de connexion au serveur';
          
          // Fallback : ajouter localement
          const vehicle: Vehicle = {
            ...this.newVehicle,
            id: this.vehicles.length + 1
          };
          this.vehicles.push(vehicle);
          this.showAddForm = false;
          this.resetForm();
          alert('Véhicule ajouté (mode hors ligne) !');
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.newVehicle.brand || !this.newVehicle.model || !this.newVehicle.plate_number) {
      alert('Veuillez remplir tous les champs obligatoires');
      return false;
    }
    return true;
  }

  deleteVehicle(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
      this.loading = true;
      this.error = '';
      
      this.vehicleService.deleteVehicle(id).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.success) {
            this.vehicles = this.vehicles.filter(v => v.id !== id);
            alert('Véhicule supprimé avec succès !');
          } else {
            this.error = response.message || 'Erreur lors de la suppression';
          }
        },
        error: (error) => {
          this.loading = false;
          console.error('Erreur API:', error);
          this.error = 'Erreur de connexion au serveur';
          
          // Fallback : supprimer localement
          this.vehicles = this.vehicles.filter(v => v.id !== id);
          alert('Véhicule supprimé (mode hors ligne) !');
        }
      });
    }
  }

  editVehicle(vehicle: Vehicle): void {
    // Ici on pourra implémenter l'édition
    alert('Fonctionnalité d\'édition à implémenter !');
  }

  getAssurance(vehicle: Vehicle): void {
    // Ici on pourra rediriger vers la page d'assurance
    alert(`Demande d'assurance pour ${vehicle.brand} ${vehicle.model}`);
  }
}
