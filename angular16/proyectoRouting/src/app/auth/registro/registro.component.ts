import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({ selector: 'app-registro', templateUrl: './registro.component.html', styleUrls: ['./registro.component.css'] })

export class RegistroComponent {
    usuario = ''; password = ''; mensaje = '';

  constructor(private auth: AuthService, private router: Router) { }

  registrar() {
    if (this.usuario && this.password) {
      this.auth.registrar(this.usuario, this.password); this.mensaje = ' ✅ Usuario registrado correctamente';
      setTimeout(() => { this.router.navigate(['/login']); }, 2000);
    }
  }
}
