import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Necesario para los selectores
import { PrediccionService } from '../../services/prediccion.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  usuario = '';
  prediccion: any = null;
  cargandoPrediccion = false;

  // Variables para el formulario de predicción
  datosPrediccion = {
    mes: 7, // Julio por defecto
    temporada: 'Invierno',
    precio_noche: 350.0,
    noches: 3
  };

  constructor(
    private router: Router, 
    private prediccionService: PrediccionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() { 
    this.usuario = localStorage.getItem('usuario') || 'Admin'; 
  }

  cerrarSesion() { 
    localStorage.clear(); 
    this.router.navigate(['/']); 
  }

  predecirDemanda() {
    this.cargandoPrediccion = true;
    this.prediccion = null;
    
    // Convertimos la temporada a código numérico
    let temporadaCod = 0;
    if (this.datosPrediccion.temporada === 'Otono') temporadaCod = 1;
    if (this.datosPrediccion.temporada === 'Invierno') temporadaCod = 2;
    if (this.datosPrediccion.temporada === 'Primavera') temporadaCod = 3;

    const payload = {
      mes: this.datosPrediccion.mes,
      temporada_cod: temporadaCod,
      precio_noche: this.datosPrediccion.precio_noche,
      noches: this.datosPrediccion.noches
    };

    this.prediccionService.obtenerPrediccion(payload).subscribe({
      next: (data) => {
        this.prediccion = data;
        this.cargandoPrediccion = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al predecir', err);
        alert('Error al conectar con la IA.');
        this.cargandoPrediccion = false;
        this.cdr.detectChanges();
      }
    });
  }
}