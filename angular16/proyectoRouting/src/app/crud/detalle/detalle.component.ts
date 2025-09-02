import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.css']
})
export class DetalleComponent implements OnInit {
  nombre = '';
  personaje: any = null;
  cargando = true;

  constructor(private ruta: ActivatedRoute, private apiService: ApiService) { }

  ngOnInit(): void {
    this.nombre = this.ruta.snapshot.paramMap.get('nombre') || '';
    this.apiService.buscarPersonaje(this.nombre).subscribe(resultado => {
      this.personaje = resultado;
      console.log(this.personaje);
      this.cargando = false;
    });
  }
}
