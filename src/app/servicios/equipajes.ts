import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Equipaje } from '../interfaces/equipaje.interface';

@Injectable({
  providedIn: 'root'
})
export class EquipajesService {
  private apiUrl = 'https://vuelos-api.multicomp.pe/api/equipajes/';

  constructor(private http: HttpClient) { }

  getEquipajes(): Observable<Equipaje[]> {
    return this.http.get<Equipaje[]>(this.apiUrl);
  }
}
