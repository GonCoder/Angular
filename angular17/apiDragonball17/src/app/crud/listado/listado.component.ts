import { Component } from '@angular/core';
import { Dato } from '../dato.model';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [],
  templateUrl: './listado.component.html',
  styleUrl: './listado.component.css'
})
export class ListadoComponent {
datosListar: Dato[] = [
    { nombre: "Videl", fuerza: 100 },
    { nombre: "Goku", fuerza: 999 },
    { nombre: "Dabra", fuerza: 666 },
    { nombre: "Vegeta", fuerza: 696 },
    { nombre: "Krillin", fuerza: 69 },
    { nombre: "Bulma", fuerza: 10 },
    { nombre: "Janemba", fuerza: 666 },
  ]
}
