import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dato } from '../dato';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.css']
})
export class ListadoComponent {

  constructor(public auth: AuthService) {}

  @Input() datos: Dato[] = [];

  @Output() eliminarDato = new EventEmitter<number>();
  emitirEliminacion(index: number): void {
    this.eliminarDato.emit(index);
  }

  @Output() actualizarDato = new EventEmitter<{ dato: Dato, index: number }>();
  emitirActualizacion(dato: Dato, index: number): void {
    this.actualizarDato.emit({ dato, index });
  }
}
