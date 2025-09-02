import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dato } from '../dato';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-dato',
  templateUrl: './dato.component.html',
  styleUrls: ['./dato.component.css']
})
export class DatoComponent {
  mensajeError = ''; // ✅ Se mostrará si no se encuentra el personaje

  constructor(private apiService: ApiService) { }

  @Output()
  enviarDato: EventEmitter<Dato> = new EventEmitter<Dato>(); // tuberia
  enviaDato(nombre: string, fuerza: number | null) {
    this.mensajeError = '';

    const tieneFuerza = !isNaN(fuerza as number) && fuerza !== null;

    // ✅ Opción 1: nombre y fuerza → imagen por defecto
    if (nombre && tieneFuerza) {
      this.enviarDato.emit({
        nombre,
        fuerza,
        imagen: '/assets/default.jpg'
      });

      // ✅ Opción 2: solo nombre → consultar API
    } else if (nombre && !tieneFuerza) {
      this.apiService.buscarPersonaje(nombre).subscribe(resultado => {
        if (resultado) {
          this.enviarDato.emit({
            nombre,
            fuerza: resultado.fuerza, // Angular podría interpretarlo como un NaN, sino viene como número desde la API
            imagen: resultado.imagen
          });
        } else {
          // ❌ No se encontró el personaje
          this.mensajeError = '❌ Personaje no encontrado en la API.';
        }
      });
    }
  }

  @Input()
  datoActualizar: Dato | null = null;
}
