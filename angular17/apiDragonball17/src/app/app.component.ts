import { Component } from '@angular/core';
import { ListadoComponent } from "./crud/listado/listado.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListadoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Decoradores';
}
