import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReservasService } from '../../servicios/reservas';

@Component({
  selector: 'app-buscar-reserva',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './buscar-reserva.html',
  styleUrl: './buscar-reserva.css'
})
export class BuscarReservaComponent {
  documentoBusqueda: string = '';
  vueloBusqueda: string = '';
  reservaEncontrada: any = null;
  mensajeError: string = '';
  buscando: boolean = false;

  constructor(
    private reservasService: ReservasService,
    private cdr: ChangeDetectorRef
  ) {}

  ejecutarBusqueda(): void {
    if (!this.documentoBusqueda || !this.vueloBusqueda) return;

    this.buscando = true;
    this.reservaEncontrada = null;
    this.mensajeError = '';

    // Llamamos al método POST para cumplir con el criterio 6 del examen
    this.reservasService.buscarReservaPost({"documento":this.documentoBusqueda,"numeor_vuelo": this.vueloBusqueda}).subscribe({
      next: (res) => {
        this.reservaEncontrada = res;
        this.buscando = false;
        this.cdr.detectChanges(); // Refresco para mostrar la boleta
      },
      error: (err) => {
        // Mostramos el mensaje 'detail' que viene del servidor (404)
        this.mensajeError = err.error?.detail || 'No se encontró la reserva.';
        this.buscando = false;
        this.cdr.detectChanges(); // Refresco para mostrar el error
      }
    });
  }

  // Cálculo para el criterio 10
  calcularDiasRestantes(fechaSalida: string): number {
    const hoy = new Date();
    const fechaVuelo = new Date(fechaSalida);
    const diffTime = fechaVuelo.getTime() - hoy.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
