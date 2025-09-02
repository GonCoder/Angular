import { Component } from '@angular/core';
import { Dato } from '../dato';

@Component({
  selector: 'app-principal',
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.css']
})
export class PrincipalComponent {
  datosRecibidos: Dato[] = [
    // { nombre: "Videl", fuerza: 100 },
    // { nombre: "Goku", fuerza: 999 },
    // { nombre: "Dabra", fuerza: 666 },
    // { nombre: "Vegeta", fuerza: 696 },
    // { nombre: "Krillin", fuerza: 69 },
    // { nombre: "Bulma", fuerza: 10 },
    // { nombre: "Janemba", fuerza: 666 },
  ];

  recibirDato(dato: Dato): void {
    console.log('Dato recibido en "AppComponent" para ser pasado a ListadoComponent:', this.datosRecibidos);
    this.datosRecibidos.push({...dato});
  }

  public datoActualizar: Dato | null = null;

  eliminarDato(index: number): void {
    console.log('Índice recibido para eliminar:', index);
    this.datosRecibidos.splice(index, 1);
  }
  actualizarDato(dato: Dato, index: number): void {
    console.log('Dato recibido para actualizar:', dato, 'en la posición', index);
     this.datoActualizar = { ...dato }; // Enviamos copia al formulario 
     this.datosRecibidos.splice(index, 1); // Quitamos el dato para sustituirlo luego
  }
}
