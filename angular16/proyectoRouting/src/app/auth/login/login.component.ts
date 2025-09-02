import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({ selector: 'app-login', templateUrl: './login.component.html', styleUrls: ['./login.component.css'] })

export class LoginComponent {
    usuario = ''; password = ''; mensaje = '';
  constructor(private auth: AuthService, private router: Router) { }
  login() {
    const correcto = this.auth.login(this.usuario, this.password);
     if (correcto) { this.mensaje = ''; this.router.navigate(['/']); }
    else { this.mensaje = ' ❌ ✅ Redirige a la página principal Usuario o contraseña incorrectos.'; }
  }
}
