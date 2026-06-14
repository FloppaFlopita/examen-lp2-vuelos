import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaVuelosComponent } from './componentes/lista-vuelos/lista-vuelos';
import { ListaEquipajesComponent } from './componentes/lista-equipajes/lista-equipajes';
import { ListaReservasComponent } from './componentes/lista-reservas/lista-reservas';
import { CrearReservaComponent } from './componentes/crear-reserva/crear-reserva';
import { BuscarReservaComponent } from './componentes/buscar-reserva/buscar-reserva';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaVuelosComponent, ListaEquipajesComponent, ListaReservasComponent,CrearReservaComponent,BuscarReservaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('examen-vuelos');
  pestanaActiva = signal('inicio');
  cambiarPestana(nombrePestana: string) {
    this.pestanaActiva.set(nombrePestana);
  }
}

