import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { LoginRequest } from '../../models/auth.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  username = '';
  password = '';
  cargando = false;
  errorMensaje = '';
  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.cargando = true;
    this.errorMensaje = '';
    const credentials: LoginRequest = { username: this.username, password: this.password };
    this.authService.login(credentials).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.cargando = false; this.errorMensaje = 'Credenciales incorrectas.'; }
    });
  }
}
