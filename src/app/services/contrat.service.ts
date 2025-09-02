import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Contrat {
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
  notes?: string;
  garanties: any[];
  vehicle?: any;
  compagnie?: any;
  created_at: string;
  updated_at: string;
}

export interface ContratRequest {
  vehicle_id: number;
  compagnie_id: number;
  garanties: number[];
  date_debut: string;
  date_fin: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContratService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(private http: HttpClient) {}

  // Récupérer tous les contrats de l'utilisateur
  getContrats(): Observable<ApiResponse<Contrat[]>> {
    return this.http.get<ApiResponse<Contrat[]>>(`${this.apiUrl}/contracts`, { headers: this.headers });
  }

  // Récupérer un contrat spécifique
  getContratById(id: number): Observable<ApiResponse<Contrat>> {
    return this.http.get<ApiResponse<Contrat>>(`${this.apiUrl}/contracts/${id}`, { headers: this.headers });
  }

  // Créer un nouveau contrat
  createContrat(contratData: ContratRequest): Observable<ApiResponse<Contrat>> {
    return this.http.post<ApiResponse<Contrat>>(`${this.apiUrl}/contracts`, contratData, { headers: this.headers });
  }

  // Renouveler un contrat
  renewContrat(id: number): Observable<ApiResponse<Contrat>> {
    return this.http.post<ApiResponse<Contrat>>(`${this.apiUrl}/contracts/${id}/renew`, {}, { headers: this.headers });
  }

  // Télécharger l'attestation
  downloadAttestation(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/contracts/${id}/attestation`, { 
      headers: this.headers,
      responseType: 'blob'
    });
  }

  // Annuler un contrat
  cancelContrat(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/contracts/${id}`, { headers: this.headers });
  }

  // Obtenir l'échéancier des contrats
  getEcheancier(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/contracts/echeancier`, { headers: this.headers });
  }
}
