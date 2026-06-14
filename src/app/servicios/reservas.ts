import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reserva } from '../interfaces/reserva.interface';

@Injectable({
  providedIn: 'root'
})
export class ReservasService {
  // Asegúrate de que termine en slash /
  private apiUrl = 'https://vuelos-api.multicomp.pe/api/reservas/';

  constructor(private http: HttpClient) { }

  // PASO 3
  getReservas(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(this.apiUrl);
  }

  // PASO 4
  crearReserva(payload: any): Observable<Reserva> {
    return this.http.post<Reserva>(this.apiUrl, payload);
  }

  // PASO 5: EL BUSCADOR
  buscarReserva(documento: string, numeroVuelo: string): Observable<Reserva> {
    let params = new HttpParams()
      .set('documento', documento)
      .set('numero_vuelo', numeroVuelo);

    // Hacemos el GET a la ruta específica de buscar
    return this.http.get<Reserva>(`${this.apiUrl}buscar/`, { params });
  }
  buscarReservaPost(documento: string, numero_vuelo: string) {
  // Nota: El backend espera "numero_vuelo", no "numero"
  const body = {
    documento: documento,
    numero_vuelo: numero_vuelo
  };
  return this.http.post(`${this.apiUrl}/reservas/buscar-post/`, body);
}
}
