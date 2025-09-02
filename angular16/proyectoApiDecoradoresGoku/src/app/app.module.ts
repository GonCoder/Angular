import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { ListadoComponent } from './crud/listado/listado.component';
import { DatoComponent } from './crud/dato/dato.component';
import { FormsModule } from '@angular/forms';
import { PrincipalComponent } from './crud/principal/principal.component';

@NgModule({
  declarations: [
    AppComponent,
    ListadoComponent,
    DatoComponent,
    PrincipalComponent
  ],
  imports: [
    BrowserModule, FormsModule, HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
