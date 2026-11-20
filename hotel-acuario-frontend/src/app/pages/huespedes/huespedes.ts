import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-huespedes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './huespedes.html',
  styleUrls: ['./huespedes.css']
})
export class HuespedesComponent implements OnInit {
  reservas: any[] = [];
  busqueda = '';
  cargando = false;

  constructor(private reservaService: ReservaService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.cargarReservas(); }

  cargarReservas() {
    this.cargando = true;
    this.reservaService.listarTodas().subscribe({
      next: (data) => { this.reservas = data; this.cargando = false; this.cdr.detectChanges(); },
      error: (err) => { console.error(err); this.cargando = false; }
    });
  }

  get reservasFiltradas(): any[] {
    if (!this.busqueda) return this.reservas;
    const busq = this.busqueda.toLowerCase();
    return this.reservas.filter(r => 
      r.huesped?.nombre?.toLowerCase().includes(busq) || 
      r.huesped?.apellido?.toLowerCase().includes(busq) || 
      r.huesped?.dni?.includes(busq)
    );
  }
}
