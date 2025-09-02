import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Sinistre {
  id: number;
  sinistre_number: string;
  user_id: number;
  contract_id: number;
  managed_by?: number;
  type: 'collision' | 'vol' | 'incendie' | 'bris' | 'autre';
  incident_date: string;
  location: string;
  description: string;
  estimated_damage: number;
  status: 'nouveau' | 'en_cours' | 'valide' | 'rejete';
  manager_notes?: string;
  contract?: any;
  created_at: string;
  updated_at: string;
}

export interface SinistreRequest {
  contract_id: number;
  type: 'collision' | 'vol' | 'incendie' | 'bris' | 'autre';
  incident_date: string;
  location: string;
  description: string;
  estimated_damage: number;
}

export interface SinistreStats {
  total: number;
  nouveau: number;
  en_cours: number;
  valide: number;
  rejete: number;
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
export class SinistreService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(private http: HttpClient) {}

  getSinistres(filters?: any): Observable<ApiResponse<Sinistre[]>> {
    let url = `${this.apiUrl}/sinistres`;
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
    return this.http.get<ApiResponse<Sinistre>>(`${this.apiUrl}/sinistres/${id}`, { headers: this.headers });
  }

  createSinistre(sinistre: SinistreRequest): Observable<ApiResponse<Sinistre>> {
    return this.http.post<ApiResponse<Sinistre>>(`${this.apiUrl}/sinistres`, sinistre, { headers: this.headers });
  }

  updateSinistre(id: number, sinistre: Partial<SinistreRequest>): Observable<ApiResponse<Sinistre>> {
    return this.http.put<ApiResponse<Sinistre>>(`${this.apiUrl}/sinistres/${id}`, sinistre, { headers: this.headers });
  }

  deleteSinistre(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/sinistres/${id}`, { headers: this.headers });
  }

  getSinistreStats(): Observable<ApiResponse<SinistreStats>> {
    return this.http.get<ApiResponse<SinistreStats>>(`${this.apiUrl}/sinistres/stats`, { headers: this.headers });
  }

  // Méthodes utilitaires
  getTypeSinistreText(type: string): string {
    const types = {
      'collision': 'Collision',
      'vol': 'Vol',
      'incendie': 'Incendie',
      'bris': 'Bris',
      'autre': 'Autre'
    };
    return types[type as keyof typeof types] || type;
  }

  getStatutText(statut: string): string {
    const statuts = {
      'nouveau': 'Nouveau',
      'en_cours': 'En cours',
      'valide': 'Validé',
      'rejete': 'Rejeté'
    };
    return statuts[statut as keyof typeof statuts] || statut;
  }

  getStatutClass(statut: string): string {
    const classes = {
      'nouveau': 'status-warning',
      'en_cours': 'status-info',
      'valide': 'status-success',
      'rejete': 'status-danger'
    };
    return classes[statut as keyof typeof classes] || 'status-secondary';
  }
}
