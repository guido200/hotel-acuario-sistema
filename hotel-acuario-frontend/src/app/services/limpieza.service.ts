import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LimpiezaService {
  private apiUrl = `${environment.apiUrl}/limpieza`;
  constructor(private http: HttpClient) { }
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' });
  }
  generarAlertas(): Observable<any> {
    return this.http.post(`${this.apiUrl}/generar-alertas`, {}, { headers: this.getHeaders() });
  }
  completarLimpieza(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/completar/${id}`, {}, { headers: this.getHeaders() });
  }
}
