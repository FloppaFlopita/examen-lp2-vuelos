import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vuelo } from '../interfaces/vuelo.interface';

@Injectable({
  providedIn: 'root'
})
export class VuelosService {

  private apiUrl = 'https://vuelos-api.multicomp.pe/api/vuelos/';

  constructor(private http: HttpClient) { }


  getVuelos(ordenarPor?: string): Observable<Vuelo[]> {
    let params = new HttpParams();


    if (ordenarPor) {
      params = params.set('order', ordenarPor);
    }

    return this.http.get<Vuelo[]>(this.apiUrl, { params });
  }
}
