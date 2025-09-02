import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DevisRequest {
  vehicle_id?: number;
  brand: string;
  model: string;
  year: number;
  plate_number: string;
  power_fiscal: number;
  category: string;
  fuel_type: string;
  mileage: number;
  garanties: number[];
  compagnie_id?: number;
}

export interface DevisResponse {
  id: number;
  montant: number;
  statut: string;
  garanties: any[];
  compagnie: any;
  vehicle_info: any;
  created_at: string;
}

export interface Garantie {
  id: number;
  name: string;
  display_name: string;
  description: string;
  coefficient: number;
  is_required: boolean;
}

export interface Compagnie {
  id: number;
  name: string;
  description: string;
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
export class DevisService {
  private apiUrl = 'http://localhost:8000/api';
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  });

  constructor(private http: HttpClient) {}

  // Calculer un devis
  calculateDevis(devisData: DevisRequest): Observable<ApiResponse<DevisResponse>> {
    return this.http.post<ApiResponse<DevisResponse>>(`${this.apiUrl}/devis/calculate`, devisData, { headers: this.headers });
  }

  // Créer un devis
  createDevis(devisData: DevisRequest): Observable<ApiResponse<DevisResponse>> {
    return this.http.post<ApiResponse<DevisResponse>>(`${this.apiUrl}/devis`, devisData, { headers: this.headers });
  }

  // Récupérer tous les devis de l'utilisateur
  getDevis(): Observable<ApiResponse<DevisResponse[]>> {
    return this.http.get<ApiResponse<DevisResponse[]>>(`${this.apiUrl}/devis`, { headers: this.headers });
  }

  // Récupérer un devis spécifique
  getDevisById(id: number): Observable<ApiResponse<DevisResponse>> {
    return this.http.get<ApiResponse<DevisResponse>>(`${this.apiUrl}/devis/${id}`, { headers: this.headers });
  }

  // Récupérer les garanties disponibles
  getGaranties(): Observable<ApiResponse<Garantie[]>> {
    return this.http.get<ApiResponse<Garantie[]>>(`${this.apiUrl}/devis/garanties`, { headers: this.headers });
  }

  // Récupérer les compagnies disponibles
  getCompagnies(): Observable<ApiResponse<Compagnie[]>> {
    return this.http.get<ApiResponse<Compagnie[]>>(`${this.apiUrl}/devis/compagnies`, { headers: this.headers });
  }

  // Récupérer les tarifs par catégorie
  getTarifs(): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/devis/tarifs`, { headers: this.headers });
  }
}
