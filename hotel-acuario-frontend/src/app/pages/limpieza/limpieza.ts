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
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { this.cargarDatos(); }

  getHeaders() {
    return new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  }

  cargarDatos() {
    this.cargando = true;
    
    // CORREGIDO: Añadido /api
    this.http.get<any[]>(`${environment.apiUrl}/api/limpieza/pendientes`, { headers: this.getHeaders() }).subscribe({
      next: (data) => { 
        this.pendientes = data; 
        this.cargando = false; 
        this.cdr.detectChanges();
      }
    });

    // CORREGIDO: Añadido /api
    this.http.get<any[]>(`${environment.apiUrl}/api/limpieza/historial`, { headers: this.getHeaders() }).subscribe({
      next: (data) => { 
        this.historial = data; 
        this.cdr.detectChanges();
      }
    });
  }

  completar(id: number) {
    // CORREGIDO: Añadido /api
    this.http.put(`${environment.apiUrl}/api/limpieza/completar/${id}`, {}, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.mensaje = 'Limpieza completada. Cuarto disponible.';
        this.cargarDatos(); 
        setTimeout(() => this.mensaje = '', 3000);
      }
    });
  }
}