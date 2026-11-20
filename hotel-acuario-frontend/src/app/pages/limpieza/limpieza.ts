import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-limpieza',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './limpieza.html',
  styleUrls: ['./limpieza.css']
})
export class LimpiezaComponent implements OnInit {
  pendientes: any[] = [];
  historial: any[] = [];
  cargando = false;
  mensaje = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef // <-- Inyectamos el detector
  ) {}

  ngOnInit() { this.cargarDatos(); }

  getHeaders() {
    return new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  }

  cargarDatos() {
    this.cargando = true;
    
    // Traemos los pendientes
    this.http.get<any[]>(`${environment.apiUrl}/limpieza/pendientes`, { headers: this.getHeaders() }).subscribe({
      next: (data) => { 
        this.pendientes = data; 
        this.cargando = false; 
        this.cdr.detectChanges(); // <-- Forzamos la actualización de la vista
      }
    });

    // Traemos el historial
    this.http.get<any[]>(`${environment.apiUrl}/limpieza/historial`, { headers: this.getHeaders() }).subscribe({
      next: (data) => { 
        this.historial = data; 
        this.cdr.detectChanges(); // <-- Forzamos la actualización de la vista
      }
    });
  }

  completar(id: number) {
    this.http.put(`${environment.apiUrl}/limpieza/completar/${id}`, {}, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.mensaje = 'Limpieza completada. Cuarto disponible.';
        this.cargarDatos(); 
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }
}