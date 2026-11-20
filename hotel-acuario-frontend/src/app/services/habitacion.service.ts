import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Habitacion } from '../models/habitacion.model';

@Injectable({ providedIn: 'root' })
export class HabitacionService {
  private apiUrl = `${environment.apiUrl}/habitaciones`;
  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' });
  }

  listarTodas(): Observable<Habitacion[]> {
    return this.http.get<Habitacion[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  listarDisponibles(entrada: string, salida: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/disponibles?entrada=${entrada}T14:00:00&salida=${salida}T12:00:00`, { headers: this.getHeaders() });
  }

  crear(habitacion: any): Observable<any> {
    return this.http.post(this.apiUrl, habitacion, { headers: this.getHeaders() });
  }
  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }
}
