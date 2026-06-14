import { Vuelo } from './vuelo.interface';
import { Equipaje } from './equipaje.interface';

export interface EquipajePasajero {
  id: number;
  equipaje: Equipaje;
  cantidad: number;
  subtotal: string;
}

export interface Pasajero {
  id: number;
  nombre: string;
  documento: string;
  equipaje: EquipajePasajero[];
}

export interface Reserva {
  id: number;
  vuelo: Vuelo;
  total: string;
  creado: string;
  pasajeros: Pasajero[];
}
