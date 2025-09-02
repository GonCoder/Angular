import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
private baseUrl = 'https://dragonball-api.com/api/characters?name=';
  constructor(private http: HttpClient) {}

  buscarPersonaje(nombre: string) {
     return this.http.get<any>(this.baseUrl + nombre).pipe ( 

      map(respuesta => { const personaje = respuesta?.[0];  if (personaje) { const kiLimpio = parseInt(personaje.ki.replace(/\./g, ''), 10);

      return { fuerza: kiLimpio || 0, imagen: personaje.image || '/assets/default.jpg' }; }
      
      return null; }), catchError(() => of(null))
     );
     } 
    }

