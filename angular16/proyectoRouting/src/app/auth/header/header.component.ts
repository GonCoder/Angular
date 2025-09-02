import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({ selector: 'app-header', templateUrl: './header.component.html', styleUrls: ['./header.component.css'] })

export class HeaderComponent {
  constructor(private auth: AuthService, private router: Router) { }
  estaLogueado(): boolean { return this.auth.estaLogueado(); }

  usuarioLogueado(): string | null { return this.auth.usuarioLogueado(); }

  logout(): void { this.auth.logout(); this.router.navigate(['/']); }
}