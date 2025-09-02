import { Component } from '@angular/core';
import { Dato } from '../dato';

@Component({
  selector: 'app-principal',
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.css']
})
export class PrincipalComponent {
  personajes: Dato[] = [];

  recibirDato(nuevo: Dato) {
    this.personajes.push(nuevo);
  }

  eliminarPorIndice(index: number) {
    this.personajes.splice(index, 1);
  }

  datoActualizar: Dato | null = null;
  actualizarDato(dato: Dato, index: number) {
    this.eliminarPorIndice(index); // borra el original
    this.datoActualizar = { ...dato }; // pasa una copia para editarlo
  }
}
