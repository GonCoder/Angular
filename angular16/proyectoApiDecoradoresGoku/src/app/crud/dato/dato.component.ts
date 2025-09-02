import { Component, EventEmitter, Input, Output,  } from '@angular/core';
import { Dato } from '../dato';
import { ApiService } from 'src/app/api.service';

@Component({
  selector: 'app-dato',
  templateUrl: './dato.component.html',
  styleUrls: ['./dato.component.css']
})
export class DatoComponent {
  @Input() datoActualizar: Dato | null = null;
  @Output()
  enviarDato = new EventEmitter<Dato>();
  mensajeError = ''; // ✅ Se mostrará si no se encuentra el personaje 
  constructor(private apiService: ApiService) { }

  enviaDato(nombre: string, fuerza: number | null) {
    this.mensajeError = '';
    const tieneFuerza = !isNaN(fuerza as number) && fuerza !== null;

    if (nombre && tieneFuerza) {
      this.enviarDato.emit({ nombre, fuerza, imagen: '/assets/default.jpg' });
    }
    else if (nombre && !tieneFuerza) {
      this.apiService.buscarPersonaje(nombre).subscribe(resultado => {
        if (resultado) { 
          this.enviarDato.emit({ nombre, fuerza: resultado.fuerza, imagen: resultado.imagen });
         }
          else { 
            this.mensajeError = '❌ Personaje no encontrado en la API.'} });}}}