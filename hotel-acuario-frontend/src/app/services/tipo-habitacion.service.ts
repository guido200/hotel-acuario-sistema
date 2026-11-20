import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { TipoHabitacion } from '../models/tipo-habitacion.model';

@Injectable({ providedIn: 'root' })
export class TipoHabitacionService {
  private apiUrl = `${environment.apiUrl}/tipos-habitacion`;
  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' });
  }

  listarTodos(): Observable<TipoHabitacion[]> {
    return this.http.get<TipoHabitacion[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  crear(tipo: TipoHabitacion): Observable<any> {
    return this.http.post(this.apiUrl, tipo, { headers: this.getHeaders() });
  }

  actualizar(id: number, tipo: TipoHabitacion): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, tipo, { headers: this.getHeaders() });
  }

  // ──────────────────────────────────────────────
  //  DELETE - Eliminar tipo de habitación
  // ──────────────────────────────────────────────
  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}