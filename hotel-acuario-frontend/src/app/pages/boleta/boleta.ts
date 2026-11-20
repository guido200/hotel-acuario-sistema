import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-boleta',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './boleta.html',
  styleUrls: ['./boleta.css']
})
export class BoletaComponent implements OnInit {
  datos: any = null;
  fechaActual = new Date();

  ngOnInit() {
    // Recuperamos los datos que guardamos al confirmar la reserva
    const dataGuardada = localStorage.getItem('ultimaReserva');
    if (dataGuardada) {
      this.datos = JSON.parse(dataGuardada);
    }
  }

  imprimir() {
    window.print(); // Abre la ventana de impresión del navegador
  }
}
