import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({ selector: 'app-transformaciones', templateUrl: './transformaciones.component.html', styleUrls: ['./transformaciones.component.css'] })

export class TransformacionesComponent implements OnInit {
  nombre = '';
  transformaciones: any[] = [];
  cargando = true;

  constructor(private ruta: ActivatedRoute, private http: HttpClient) { }

  ngOnInit(): void {
    this.nombre = this.ruta.snapshot.paramMap.get('nombre') || ''; this.http.get<any[]>('https://dragonball-api.com/api/transformations/').subscribe(data => {
      this.transformaciones = data.filter(t => t.name.toLowerCase().includes(this.nombre.toLowerCase())); this.cargando = false;

    });
  }
}