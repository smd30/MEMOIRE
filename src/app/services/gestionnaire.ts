import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  total_contracts: number;
  active_contracts: number;
  expired_contracts: number;
  total_sinistres: number;
  pending_sinistres: number;
  total_users: number;
  new_users_this_month: number;
  total_revenue: number;
  monthly_revenue: number;
}

export interface Contract {
  id: number;
  contract_number: string;
  user_id: number;
  vehicle_id: number;
  start_date: string;
  end_date: string;
  duration_months: number;
  base_premium: number;
  total_premium: number;
  taxes: number;
  status: 'draft' | 'active' | 'expired' | 'cancelled';
  user?: any;
  vehicle?: any;
  created_at: string;
  updated_at: string;
}

export interface Sinistre {
  id: number;
  sinistre_number: string;
  user_id: number;
  contract_id: number;
  type: 'collision' | 'vol' | 'incendie' | 'bris' | 'autre';
  incident_date: string;
  location: string;
  description: string;
  estimated_damage: number;
  status: 'nouveau' | 'en_cours' | 'valide' | 'rejete';
  manager_notes?: string;
  user?: any;
  contract?: any;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  id_number: string;
  id_type: string;
  profession: string;
  annual_income: number;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GestionnaireService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(private http: HttpClient) {}

  // Dashboard
  getDashboardStats(): Observable<ApiResponse<DashboardStats>> {
    return this.http.get<ApiResponse<DashboardStats>>(`${this.apiUrl}/gestionnaires/dashboard`, { headers: this.headers });
  }

  // Contrats
  getAllContracts(filters?: any): Observable<ApiResponse<Contract[]>> {
    let url = `${this.apiUrl}/gestionnaires/contracts`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<Contract[]>>(url, { headers: this.headers });
  }

  getContractById(id: number): Observable<ApiResponse<Contract>> {
    return this.http.get<ApiResponse<Contract>>(`${this.apiUrl}/gestionnaires/contracts/${id}`, { headers: this.headers });
  }

  cancelContract(id: number, reason: string): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/gestionnaires/contracts/${id}/cancel`, { reason }, { headers: this.headers });
  }

  // Sinistres
  getAllSinistres(filters?: any): Observable<ApiResponse<Sinistre[]>> {
    let url = `${this.apiUrl}/gestionnaires/sinistres`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<Sinistre[]>>(url, { headers: this.headers });
  }

  getSinistreById(id: number): Observable<ApiResponse<Sinistre>> {
    return this.http.get<ApiResponse<Sinistre>>(`${this.apiUrl}/gestionnaires/sinistres/${id}`, { headers: this.headers });
  }

  updateSinistre(id: number, data: any): Observable<ApiResponse<Sinistre>> {
    return this.http.put<ApiResponse<Sinistre>>(`${this.apiUrl}/gestionnaires/sinistres/${id}`, data, { headers: this.headers });
  }

  assignExpert(sinistreId: number, expertId: number): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/gestionnaires/sinistres/${sinistreId}/assign-expert`, { expert_id: expertId }, { headers: this.headers });
  }

  // Utilisateurs
  getAllUsers(filters?: any): Observable<ApiResponse<User[]>> {
    let url = `${this.apiUrl}/gestionnaires/users`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<User[]>>(url, { headers: this.headers });
  }

  getUserById(id: number): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/gestionnaires/users/${id}`, { headers: this.headers });
  }

  // Notifications
  sendNotification(data: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/gestionnaires/notifications/send`, data, { headers: this.headers });
  }

  // Rapports
  generateReport(type: string, filters?: any): Observable<ApiResponse<any>> {
    let url = `${this.apiUrl}/gestionnaires/reports/${type}`;
    if (filters) {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
      url += `?${params.toString()}`;
    }
    return this.http.get<ApiResponse<any>>(url, { headers: this.headers });
  }

  // Méthodes utilitaires
  getStatusText(status: string): string {
    const statuses = {
      'draft': 'Brouillon',
      'active': 'Actif',
      'expired': 'Expiré',
      'cancelled': 'Annulé',
      'nouveau': 'Nouveau',
      'en_cours': 'En cours',
      'valide': 'Validé',
      'rejete': 'Rejeté'
    };
    return statuses[status as keyof typeof statuses] || status;
  }

  getStatusClass(status: string): string {
    const classes = {
      'draft': 'status-secondary',
      'active': 'status-success',
      'expired': 'status-warning',
      'cancelled': 'status-danger',
      'nouveau': 'status-warning',
      'en_cours': 'status-info',
      'valide': 'status-success',
      'rejete': 'status-danger'
    };
    return classes[status as keyof typeof classes] || 'status-secondary';
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('fr-FR');
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  }
}
