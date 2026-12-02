import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Habitacion } from '../models/habitacion.model';

@Injectable({ providedIn: 'root' })
export class HabitacionService {
  // CORREGIDO: Añadido /api
  private apiUrl = `${environment.apiUrl}/api/habitaciones`;

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' });
  }

  listarTodas(): Observable<Habitacion[]> {
    return this.http.get<Habitacion[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  listarDisponibles(entrada: string, salida: string): Observable<any[]> {
    // Se mantiene igual, pero ahora la URL base ya tiene el /api
    return this.http.get<any[]>(`${this.apiUrl}/disponibles?entrada=${entrada}T14:00:00&salida=${salida}T12:00:00`, { headers: this.getHeaders() });
  }

  crear(habitacion: any): Observable<any> {
    return this.http.post(this.apiUrl, habitacion, { headers: this.getHeaders() });
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}