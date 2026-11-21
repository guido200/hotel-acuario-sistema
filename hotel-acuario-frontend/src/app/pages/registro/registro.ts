import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './registro.html',
  styleUrls: ['./registro.css']
})
export class RegistroComponent {
  datos = { nombre: '', apellido: '', username: '', password: '' };
  cargando = false;
  mensajeError = '';
  mensajeExito = '';

  constructor(private http: HttpClient, private router: Router) {}

  onRegistro() {
    this.cargando = true;
    this.mensajeError = '';
    this.mensajeExito = '';

    this.http.post<any>(`${environment.apiUrl}/auth/registro`, this.datos).subscribe({
      next: (res) => {
        this.cargando = false;
        this.mensajeExito = '¡Usuario creado con éxito! Redirigiendo al login...';
        setTimeout(() => this.router.navigate(['/']), 2000);
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err.error?.error || 'Error al registrar. Intenta de nuevo.';
      }
    });
  }
}
