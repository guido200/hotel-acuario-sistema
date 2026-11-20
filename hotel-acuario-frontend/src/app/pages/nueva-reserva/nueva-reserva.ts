import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { HabitacionService } from '../../services/habitacion.service';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-nueva-reserva',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './nueva-reserva.html',
  styleUrls: ['./nueva-reserva.css']
})
export class NuevaReservaComponent implements OnInit {
  paso = 1;
  huesped = { dni: '', nombre: '', apellido: '', celular: '' };
  reserva = { habitacionId: null, fechaEntrada: '', fechaSalida: '', metodoPago: 'Efectivo', total: 0 };
  
  // Variables para el Embudo
  todosLosDisponibles: any[] = []; // Todos los cuartos que devuelve el backend
  tiposDisponibles: any[] = [];    // Tarjetas de resumen (Ej: Simple, Deluxe)
  cuartosDelTipo: any[] = [];      // Cuartos del tipo seleccionado
  tipoSeleccionado: string = '';   // El tipo que el recepcionista eligió
  
  habitacionSeleccionada: any = null;
  noches = 0;
  cargando = false;
  mensajeError = '';

  constructor(
    private habitacionService: HabitacionService,
    private reservaService: ReservaService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {}

  siguientePaso() {
    this.mensajeError = '';
    if (this.paso === 1) {
      if (!this.huesped.dni || !this.huesped.nombre || !this.huesped.apellido) {
        this.mensajeError = 'Completa los datos del huésped.'; return;
      }
      if (this.huesped.dni.length !== 8 || !/^\d+$/.test(this.huesped.dni)) {
        this.mensajeError = 'El DNI debe tener exactamente 8 números.'; return;
      }
      if (this.huesped.celular && (this.huesped.celular.length !== 9 || !/^\d+$/.test(this.huesped.celular))) {
        this.mensajeError = 'El celular debe tener exactamente 9 números.'; return;
      }
    }
    if (this.paso === 2) {
      if (!this.reserva.fechaEntrada || !this.reserva.fechaSalida) {
        this.mensajeError = 'Selecciona las fechas de entrada y salida.'; return;
      }
      if (!this.habitacionSeleccionada) {
        this.mensajeError = 'Selecciona un cuarto.'; return;
      }
      this.calcularTotal();
    }
    this.paso++;
  }

  atras() { if (this.paso > 1) this.paso--; }

  buscarHabitaciones() {
    if (!this.reserva.fechaEntrada || !this.reserva.fechaSalida) return;
    this.cargando = true;
    this.habitacionService.listarDisponibles(this.reserva.fechaEntrada, this.reserva.fechaSalida).subscribe({
      next: (data) => {
        this.todosLosDisponibles = data;
        
        // Lógica del Embudo: Agrupamos por tipo
        const conteo: any = {};
        data.forEach(hab => {
          const tipo = hab.tipoNombre;
          if (!conteo[tipo]) {
            conteo[tipo] = { nombre: tipo, cantidad: 0, precio: hab.tipoPrecio };
          }
          conteo[tipo].cantidad++;
        });
        this.tiposDisponibles = Object.values(conteo);
        
        // Reseteamos selecciones
        this.tipoSeleccionado = '';
        this.cuartosDelTipo = [];
        this.habitacionSeleccionada = null;
        
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => { this.cargando = false; this.mensajeError = 'Error al buscar habitaciones.'; }
    });
  }

  // Cuando el recepcionista hace clic en una tarjeta de Tipo
  seleccionarTipo(nombreTipo: string) {
    this.tipoSeleccionado = nombreTipo;
    // Filtramos los cuartos para mostrar solo los de ese tipo
    this.cuartosDelTipo = this.todosLosDisponibles.filter(h => h.tipoNombre === nombreTipo);
    this.habitacionSeleccionada = null; // Reseteamos el cuarto
  }

  // Cuando el recepcionista hace clic en un cuarto específico
  seleccionarHabitacion(hab: any) {
    this.habitacionSeleccionada = hab;
    this.calcularTotal();
  }

  calcularTotal() {
    if (!this.reserva.fechaEntrada || !this.reserva.fechaSalida || !this.habitacionSeleccionada) return;
    const entrada = new Date(this.reserva.fechaEntrada);
    const salida = new Date(this.reserva.fechaSalida);
    const diff = Math.ceil((salida.getTime() - entrada.getTime()) / (1000 * 60 * 60 * 24));
    this.noches = diff > 0 ? diff : 0;
    this.reserva.total = this.noches * (this.habitacionSeleccionada.tipoPrecio || 0);
  }

    confirmarReserva() {
    this.cargando = true;
    const payload = {
      dni: this.huesped.dni, nombre: this.huesped.nombre, apellido: this.huesped.apellido, celular: this.huesped.celular,
      habitacionId: this.habitacionSeleccionada.habitacion_id,
      fechaEntrada: this.reserva.fechaEntrada + 'T14:00:00',
      fechaSalida: this.reserva.fechaSalida + 'T12:00:00',
      total: this.reserva.total,
      metodoPago: this.reserva.metodoPago
    };
    
    this.reservaService.crear(payload).subscribe({
      next: (res: any) => {
        this.cargando = false;
        
        // Guardamos los datos en la memoria para que la Boleta los lea
        const datosBoleta = {
          reserva_id: res.reserva_id,
          nombre: this.huesped.nombre,
          apellido: this.huesped.apellido,
          dni: this.huesped.dni,
          celular: this.huesped.celular,
          habitacion: this.habitacionSeleccionada.numero,
          tipo: this.habitacionSeleccionada.tipoNombre,
          fechaEntrada: this.reserva.fechaEntrada,
          fechaSalida: this.reserva.fechaSalida,
          total: this.reserva.total,
          metodoPago: this.reserva.metodoPago
        };
        
        localStorage.setItem('ultimaReserva', JSON.stringify(datosBoleta));
        this.router.navigate(['/boleta']);
      },
      error: (err) => { 
        this.cargando = false; 
        this.mensajeError = err.error?.error || 'Error al crear reserva.'; 
      }
    });
  }
}