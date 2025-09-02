import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrincipalComponent } from './principal/principal.component';
import { ListadoComponent } from './listado/listado.component';
import { DatoComponent } from './dato/dato.component';
import { RouterModule } from '@angular/router';
import { DetalleComponent } from './detalle/detalle.component';
import { TransformacionesComponent } from './transformaciones/transformaciones.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    PrincipalComponent,
    ListadoComponent,
    DatoComponent,
    DetalleComponent,
    TransformacionesComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  exports: [
    PrincipalComponent
  ]

})
export class CrudModule { }
