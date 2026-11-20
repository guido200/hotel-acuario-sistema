import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PagoService } from '../../services/pago.service';

@Component({
  selector: 'app-caja',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './caja.html',
  styleUrls: ['./caja.css']
})
export class CajaComponent implements OnInit {
  pagos: any[] = [];
  resumen: any = { efectivo: 0, transferencia: 0, total_en_caja: 0 };
  cargando = false;

  constructor(
    private pagoService: PagoService,
    private cdr: ChangeDetectorRef // <-- Inyectamos el detector
  ) {}

  ngOnInit() { this.cargarDatos(); }

  cargarDatos() {
    this.cargando = true;
    this.pagoService.listarPagos().subscribe({
      next: (data) => {
        this.pagos = data;
        this.pagoService.obtenerResumen().subscribe({
          next: (res) => { 
            this.resumen = res; 
            this.cargando = false; 
            this.cdr.detectChanges(); // <-- Forzamos la actualización
          }
        });
      },
      error: (err) => { console.error(err); this.cargando = false; }
    });
  }
}