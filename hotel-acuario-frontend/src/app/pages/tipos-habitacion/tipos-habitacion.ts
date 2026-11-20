import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TipoHabitacionService } from '../../services/tipo-habitacion.service';
import { TipoHabitacion } from '../../models/tipo-habitacion.model';

@Component({
  selector: 'app-tipos-habitacion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tipos-habitacion.html',
  styleUrls: ['./tipos-habitacion.css']
})
export class TiposHabitacionComponent implements OnInit {
  tipos: TipoHabitacion[] = [];
  nuevoTipo: TipoHabitacion = { nombre: '', precio: 0, descripcion: '', activo: true };
  idEditando: number | null = null;
  cargando = false;
  mensajeExito = '';
  mensajeError = ''; // <-- NUEVA VARIABLE

  constructor(private tipoService: TipoHabitacionService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.cargarTipos(); }

  cargarTipos() {
    this.tipoService.listarTodos().subscribe({
      next: (data) => { this.tipos = data; this.cdr.detectChanges(); },
      error: (err) => console.error('Error al cargar tipos', err)
    });
  }

  seleccionarParaEditar(tipo: TipoHabitacion) {
    this.idEditando = tipo.tipo_id!;
    this.nuevoTipo = { nombre: tipo.nombre, precio: tipo.precio, descripcion: tipo.descripcion, activo: tipo.activo };
  }

  guardarTipo() {
    if (!this.nuevoTipo.nombre || this.nuevoTipo.precio <= 0) {
      alert('Completa el nombre y un precio válido.'); return;
    }
    this.cargando = true;
    if (this.idEditando) {
      this.tipoService.actualizar(this.idEditando, this.nuevoTipo).subscribe({
        next: () => { this.finalizar('¡Tipo actualizado!'); },
        error: (err) => { console.error(err); this.cargando = false; }
      });
    } else {
      this.tipoService.crear(this.nuevoTipo).subscribe({
        next: () => { this.finalizar('¡Tipo creado!'); },
        error: (err) => { console.error(err); this.cargando = false; }
      });
    }
  }

  finalizar(mensaje: string) {
    this.mensajeExito = mensaje;
    this.idEditando = null;
    this.nuevoTipo = { nombre: '', precio: 0, descripcion: '', activo: true };
    this.cargarTipos();
    this.cargando = false;
    setTimeout(() => this.mensajeExito = '', 3000);
  }

  // ──────────────────────────────────────────────
  //  ELIMINAR TIPO (usa mensajeError en vez de alert)
  // ──────────────────────────────────────────────
       eliminarTipo(id: number) {
    if (confirm('¿Estás seguro de eliminar este tipo de habitación?')) {
      this.mensajeError = '';
      this.tipoService.eliminar(id).subscribe({
        next: () => {
          this.mensajeExito = 'Tipo eliminado correctamente';
          this.cargarTipos();
          setTimeout(() => this.mensajeExito = '', 3000);
        },
                error: (err) => {
          // Leemos el mensaje del backend de forma segura
          if (err.error && err.error.mensaje) {
            this.mensajeError = err.error.mensaje;
          } else {
            this.mensajeError = 'No se puede eliminar el tipo porque tiene habitaciones asociadas.';
          }
          setTimeout(() => this.mensajeError = '', 4000);
        }
      });
    }
  }
}