import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrlPersonaje = 'https://dragonball-api.com/api/characters?name=';
  private baseUrlTransformaciones = 'https://dragonball-api.com/api/transformations';

  constructor(private http: HttpClient) { }

  buscarPersonaje(nombre: string) {
    return this.http.get<any>(this.baseUrlPersonaje + nombre).pipe(
      map(respuesta => {
        const personaje = respuesta?.[0]; // ✅ el primer elemento del array
        if (personaje) {
          const kiLimpio = parseInt(personaje.ki.replace(/\./g, ''), 10);
          return {
            fuerza: kiLimpio || 0,
            imagen: personaje.image || '/assets/default.jpg',
            fuerzaMax: personaje.maxKi,
            descripcion: personaje.description
          };
        }
        return null;
      }),
      catchError(() => of(null))
    );
  }

  buscarTransformaciones(nombre: string) {
    return this.http.get<any[]>(this.baseUrlTransformaciones).pipe(
      map(respuesta => {
        
        if (respuesta) {
         
          return respuesta.filter(transformaciones => transformaciones.name.toLowerCase().includes(nombre.toLowerCase()));
        }
        return null;
      }),
      catchError(() => of(null))
    );
  }

}
