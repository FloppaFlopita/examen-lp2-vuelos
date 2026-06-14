
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VuelosService } from '../../servicios/vuelos.service';
import { Vuelo } from '../../interfaces/vuelo.interface';

@Component({
  selector: 'app-lista-vuelos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-vuelos.html',
  styleUrl: './lista-vuelos.css'
})
export class ListaVuelosComponent implements OnInit {
  vuelos: Vuelo[] = [];
  ordenActual: string = 'numero';

  constructor(
    private vuelosService: VuelosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarVuelos('numero');
  }

  cargarVuelos(orden: string): void {
    this.ordenActual = orden;

    // Llamamos a la API
    this.vuelosService.getVuelos(orden).subscribe({
      next: (datos) => {
        this.vuelos = datos;

        // --- ORDENAMIENTO LOCAL (Blindaje) ---
        this.aplicarOrdenamiento(orden);

        // Refrescamos la vista
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });
  }

  aplicarOrdenamiento(tipo: string): void {
    if (!this.vuelos || this.vuelos.length === 0) return;

    this.vuelos.sort((a: any, b: any) => {
      switch (tipo) {
        case 'numero':
          return String(a.numero).localeCompare(String(b.numero));
        case 'fecha':
          return new Date(a.fecha_salida).getTime() - new Date(b.fecha_salida).getTime();
        case 'origen':
          return String(a.origen).localeCompare(String(b.origen));
        case 'precio':
          return Number(a.precio) - Number(b.precio);
        default:
          return 0;
      }
    });
  }
}
