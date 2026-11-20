import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HabitacionService } from '../../services/habitacion.service';
import { TipoHabitacionService } from '../../services/tipo-habitacion.service';
import { Habitacion } from '../../models/habitacion.model';
import { TipoHabitacion } from '../../models/tipo-habitacion.model';

@Component({
  selector: 'app-habitaciones',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './habitaciones.html',
  styleUrls: ['./habitaciones.css']
})
export class HabitacionesComponent implements OnInit {
  habitaciones: Habitacion[] = [];
  tiposHabitacion: TipoHabitacion[] = [];
  resumenTipos: any[] = [];
  filtroActual: string = '';
  nuevaHabitacion = { desde: null, hasta: null, tipoId: null };
  cargando = false;
  mensajeExito = '';

  constructor(private habitacionService: HabitacionService, private tipoService: TipoHabitacionService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.cargarHabitaciones(); this.cargarTipos(); }

  cargarHabitaciones() {
    this.habitacionService.listarTodas().subscribe({
      next: (data) => {
        this.habitaciones = data;
        const conteo: any = {};
        data.forEach(hab => {
          const nombreTipo = hab.tipoNombre || 'Sin tipo';
          if (!conteo[nombreTipo]) conteo[nombreTipo] = { nombre: nombreTipo, cantidad: 0 };
          conteo[nombreTipo].cantidad++;
        });
        this.resumenTipos = Object.values(conteo);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar', err)
    });
  }

  cargarTipos() {
    this.tipoService.listarTodos().subscribe({
      next: (data) => { this.tiposHabitacion = data; this.cdr.detectChanges(); },
      error: (err) => console.error('Error al cargar tipos', err)
    });
  }

  filtrarPorTipo(nombreTipo: string) { this.filtroActual = nombreTipo; }

  get habitacionesFiltradas(): Habitacion[] {
    if (!this.filtroActual) return [];
    return this.habitaciones.filter(h => h.tipoNombre === this.filtroActual);
  }

  guardarHabitacion() {
    if (!this.nuevaHabitacion.desde || !this.nuevaHabitacion.hasta || !this.nuevaHabitacion.tipoId) { alert('Completa los campos'); return; }
    if (this.nuevaHabitacion.desde > this.nuevaHabitacion.hasta) { alert('Desde no puede ser mayor que Hasta'); return; }
    this.cargando = true;
    let creados = 0, errores = 0;
    const total = this.nuevaHabitacion.hasta - this.nuevaHabitacion.desde + 1;
    for (let i = this.nuevaHabitacion.desde; i <= this.nuevaHabitacion.hasta; i++) {
      const payload = { numero: Number(i).toString(), estado: 'Disponible', tipoHabitacion: { tipo_id: this.nuevaHabitacion.tipoId } };
      this.habitacionService.crear(payload).subscribe({
        next: () => { creados++; if (creados + errores === total) this.finalizar(creados, errores); },
        error: () => { errores++; if (creados + errores === total) this.finalizar(creados, errores); }
      });
    }
  }

  finalizar(creados: number, errores: number) {
    this.mensajeExito = `¡Se crearon ${creados} habitaciones! ${errores > 0 ? 'Algunos ya existían.' : ''}`;
    const tipoCreado = this.tiposHabitacion.find(t => t.tipo_id === this.nuevaHabitacion.tipoId);
    if (tipoCreado) this.filtroActual = tipoCreado.nombre;
    this.nuevaHabitacion = { desde: null, hasta: null, tipoId: null };
    this.cargarHabitaciones();
    this.cargando = false;
    setTimeout(() => this.mensajeExito = '', 4000);
  }

  eliminarHabitacion(id: number) {
    if (confirm('¿Eliminar habitación?')) {
      this.habitacionService.eliminar(id).subscribe({
        next: () => { this.cargarHabitaciones(); this.mensajeExito = 'Eliminada'; setTimeout(() => this.mensajeExito = '', 3000); },
        error: (err) => alert('Error: ' + (err.error?.error || 'No se pudo eliminar.'))
      });
    }
  }
}
