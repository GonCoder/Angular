import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class AuthService {
    private readonly key = 'usuario'; constructor() { }


    registrar(usuario: string, password: string): boolean {
        if (localStorage.getItem(this.key)) {
            return false;
        }
        const datos = { usuario, password };

        localStorage.setItem(this.key, JSON.stringify(datos));
        return true;
    }


    login(usuario: string, password: string): boolean {
        const guardado = localStorage.getItem(this.key);
        if (!guardado) return false;
        const datos = JSON.parse(guardado);
        return datos.usuario === usuario && datos.password === password;
    }

    logout(): void {
        localStorage.removeItem(this.key);
    }

    estaLogueado(): boolean {
        return !!localStorage.getItem(this.key);
    }

    usuarioLogueado(): string | null {
        const guardado = localStorage.getItem(this.key);
        if (!guardado)
            return null; const datos = JSON.parse(guardado); return datos.usuario;
    }

}
