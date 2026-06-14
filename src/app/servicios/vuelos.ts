import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vuelo } from '../interfaces/vuelo.interface';

@Injectable({ providedIn: 'root' })
export class VuelosService {
  private apiUrl = 'https://vuelos-api.multicomp.pe/api/vuelos';
  constructor(private http: HttpClient) {}
  getVuelos(orden?: string): Observable<Vuelo[]> {
    const url = orden ? `${this.apiUrl}/?order=${orden}` : this.apiUrl;
    return this.http.get<Vuelo[]>(url);
  }
}
