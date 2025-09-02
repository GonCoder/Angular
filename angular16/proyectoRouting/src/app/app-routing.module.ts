import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrincipalComponent } from './crud/principal/principal.component';
import { DetalleComponent } from './crud/detalle/detalle.component';
import { TransformacionesComponent } from './crud/transformaciones/transformaciones.component';
import { LoginComponent } from './auth/login/login.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { AuthGuard } from './auth/authen.guard';

const routes: Routes = [
  { path: '', component: PrincipalComponent }, // Página principal
  { path: 'detalle/:nombre', component: DetalleComponent, canActivate: [AuthGuard] },
  { path: 'transformaciones/:nombre', component: TransformacionesComponent, canActivate: [AuthGuard] }, 
  { path: 'login', component: LoginComponent }, 
  { path: 'registro', component: RegistroComponent } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
