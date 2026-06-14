
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservasService } from '../../servicios/reservas';
import { Reserva } from '../../interfaces/reserva.interface';

@Component({
  selector: 'app-lista-reservas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-reservas.html',
  styleUrl: './lista-reservas.css'
})
export class ListaReservasComponent implements OnInit {
  reservas: Reserva[] = [];

  constructor(
    private reservasService: ReservasService,
    private cdr: ChangeDetectorRef // 1. Inyectamos esto
  ) {}

  ngOnInit(): void {
    this.reservasService.getReservas().subscribe({
      next: (datos) => {
        this.reservas = datos;
        // 2. Forzamos la actualización de la vista inmediatamente
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error trayendo reservas', err);
      }
    });
  }
}
