import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReservasService } from '../../servicios/reservas';
import { Reserva } from '../../interfaces/reserva.interface';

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

    this.reservasService.buscarReserva(this.documentoBusqueda, this.vueloBusqueda).subscribe({
      next: (res) => {
        this.reservaEncontrada = res;
        this.buscando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.mensajeError = 'No se encontró la reserva.';
        this.buscando = false;
        this.cdr.detectChanges();
      }
    });
  }

  calcularDiasRestantes(fechaSalida: string): number {
    const hoy = new Date();
    const fechaVuelo = new Date(fechaSalida);
    const diffTime = fechaVuelo.getTime() - hoy.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
