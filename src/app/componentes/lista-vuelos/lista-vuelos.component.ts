import { Component, OnInit } from '@angular/core';
import { VuelosService } from '../../servicios/vuelos.service';
import { Vuelo } from '../../interfaces/vuelo.interface';

@Component({
  selector: 'app-lista-vuelos',
  standalone: true,
  imports: [],
  templateUrl: './lista-vuelos.html',
  styleUrl: './lista-vuelos.css'
})
export class ListaVuelosComponent implements OnInit {
  // Aquí se van a guardar los vuelos que lleguen de la API
  vuelos: Vuelo[] = [];

  // Inyectamos el servicio
  constructor(private vuelosService: VuelosService) {}

  // Esto se ejecuta automáticamente apenas carga la pantalla
  ngOnInit(): void {
    this.obtenerVuelos();
  }

  obtenerVuelos(): void {
    // Llamamos al servicio (por defecto traerá los datos ordenados por 'numero')
    this.vuelosService.getVuelos().subscribe({
      next: (datos) => {
        this.vuelos = datos;
        console.log('¡Datos recibidos!', this.vuelos); // Para que lo veas en la consola F12
      },
      error: (err) => {
        console.error('Hubo un error trayendo los vuelos', err);
      }
    });
  }
}
