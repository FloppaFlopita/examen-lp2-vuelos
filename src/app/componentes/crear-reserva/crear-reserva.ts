import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReservasService } from '../../servicios/reservas';
import { VuelosService } from '../../servicios/vuelos.service';
import { EquipajesService } from '../../servicios/equipajes';
import { Vuelo } from '../../interfaces/vuelo.interface';
import { Equipaje } from '../../interfaces/equipaje.interface';

@Component({
  selector: 'app-crear-reserva',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crear-reserva.html',
  styleUrl: './crear-reserva.css'
})
export class CrearReservaComponent implements OnInit {
  reservaForm: FormGroup;
  vuelosDisponibles: Vuelo[] = [];
  equipajesDisponibles: Equipaje[] = [];
  mensajeExito: string = '';

  constructor(
    private fb: FormBuilder,
    private reservasService: ReservasService,
    private vuelosService: VuelosService,
    private equipajesService: EquipajesService,
    private cdr: ChangeDetectorRef
  ) {
    this.reservaForm = this.fb.group({
      vuelo: ['', Validators.required],
      pasajeros: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.vuelosService.getVuelos().subscribe(d => { this.vuelosDisponibles = d; this.cdr.detectChanges(); });
    this.equipajesService.getEquipajes().subscribe(d => { this.equipajesDisponibles = d; this.cdr.detectChanges(); });
    this.agregarPasajero();
  }

  get totalPago(): number {
    let total = 0;
    const vueloId = this.reservaForm.get('vuelo')?.value;
    const pasajerosControls = this.pasajerosFormArray.controls;

    if (vueloId) {
      const vuelo = this.vuelosDisponibles.find(v => String(v.id) === String(vueloId));
      if (vuelo) total += (Number(vuelo.precio || 0) * pasajerosControls.length);
    }

    pasajerosControls.forEach(pasajeroGroup => {
      const equipajes = pasajeroGroup.get('equipaje')?.value || [];
      equipajes.forEach((e: any) => {
        const item = this.equipajesDisponibles.find(eq => String(eq.id) === String(e.equipaje));
        if (item) total += (Number(item.costo) * Number(e.cantidad || 0));
      });
    });
    return total;
  }

  get pasajerosFormArray() { return this.reservaForm.get('pasajeros') as FormArray; }
  equipajesPorPasajero(index: number) { return this.pasajerosFormArray.at(index).get('equipaje') as FormArray; }

  agregarPasajero() {
    this.pasajerosFormArray.push(this.fb.group({
      nombre: ['', Validators.required],
      documento: ['', Validators.required],
      equipaje: this.fb.array([])
    }));
  }

  quitarPasajero(index: number) { if (this.pasajerosFormArray.length > 1) this.pasajerosFormArray.removeAt(index); }
  agregarEquipaje(index: number) {
    this.equipajesPorPasajero(index).push(this.fb.group({
      equipaje: ['', Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]]
    }));
  }
  quitarEquipaje(pIndex: number, eIndex: number) { this.equipajesPorPasajero(pIndex).removeAt(eIndex); }

  guardarReserva() {
    if (this.reservaForm.invalid) return alert('Completa todos los campos.');
    this.reservasService.crearReserva(this.reservaForm.value).subscribe({
      next: (res) => {
        this.mensajeExito = `¡Reserva #${res.id} creada!`;
        this.reservaForm.reset();
        this.pasajerosFormArray.clear();
        this.agregarPasajero();
        this.cdr.detectChanges();
      },
      error: () => alert('Error al guardar.')
    });
  }
}
