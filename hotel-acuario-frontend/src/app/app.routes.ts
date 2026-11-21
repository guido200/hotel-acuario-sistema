import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegistroComponent } from './pages/registro/registro';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { HabitacionesComponent } from './pages/habitaciones/habitaciones';
import { TiposHabitacionComponent } from './pages/tipos-habitacion/tipos-habitacion';
import { NuevaReservaComponent } from './pages/nueva-reserva/nueva-reserva';
import { BoletaComponent } from './pages/boleta/boleta';
import { CajaComponent } from './pages/caja/caja';
import { LimpiezaComponent } from './pages/limpieza/limpieza';
import { HuespedesComponent } from './pages/huespedes/huespedes';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'habitaciones', component: HabitacionesComponent },
  { path: 'tipos-habitacion', component: TiposHabitacionComponent },
  { path: 'nueva-reserva', component: NuevaReservaComponent },
  { path: 'boleta', component: BoletaComponent },
  { path: 'caja', component: CajaComponent },
  { path: 'limpieza', component: LimpiezaComponent },
  { path: 'huespedes', component: HuespedesComponent },
  { path: '**', redirectTo: '' }
];
