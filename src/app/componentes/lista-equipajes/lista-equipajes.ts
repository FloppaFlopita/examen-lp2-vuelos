import { Component, OnInit } from '@angular/core';
import { EquipajesService } from '../../servicios/equipajes';
import { Equipaje } from '../../interfaces/equipaje.interface';

@Component({
  selector: 'app-lista-equipajes',
  standalone: true,
  imports: [],
  templateUrl: './lista-equipajes.html',
  styleUrl: './lista-equipajes.css'
})
export class ListaEquipajesComponent implements OnInit {
  equipajes: Equipaje[] = [];

  constructor(private equipajesService: EquipajesService) {}

  ngOnInit(): void {
    this.equipajesService.getEquipajes().subscribe({
      next: (datos) => {
        this.equipajes = datos;
      },
      error: (err) => {
        console.error('Error trayendo equipajes', err);
      }
    });
  }
}
