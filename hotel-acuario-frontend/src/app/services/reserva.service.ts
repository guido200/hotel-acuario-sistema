import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private apiUrl = `${environment.apiUrl}/api/reservas`;
  private habitacionUrl = `${environment.apiUrl}/api/habitaciones`;

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({ 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' });
  }

  crear(reserva: any): Observable<any> {
    return this.http.post(this.apiUrl, reserva, { headers: this.getHeaders() });
  }

  listarTodas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  // CORREGIDO: Los parámetros ahora se llaman 'entrada' y 'salida'
  listarDisponibles(fechaEntrada: string, fechaSalida: string): Observable<any[]> {
    const params = new HttpParams()
      .set('entrada', fechaEntrada + 'T14:00:00')
      .set('salida', fechaSalida + 'T12:00:00');
    return this.http.get<any[]>(`${this.habitacionUrl}/disponibles`, { headers: this.getHeaders(), params });
  }
}