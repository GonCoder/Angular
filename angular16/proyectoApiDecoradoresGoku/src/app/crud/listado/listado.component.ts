import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dato } from '../dato';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.css']
})
export class ListadoComponent {
  @Input() datosListar: Dato[] = [];

  @Output() public eliminarDato = new EventEmitter<number>();

  @Output() public actualizarDato = new EventEmitter<{ dato: Dato, index: number }>();
  
  eliminaDato(index: number): void {
    this.eliminarDato.emit(index);
  }
  actualizaDato(dato: Dato, index: number): void {
    this.actualizarDato.emit({ dato, index });
  }



  recibirDato(nuevoDato: Dato): void {
    console.log('Dato recibido en "ListadoComponent":', nuevoDato);
    this.datosListar.push(nuevoDato);
  }

}
