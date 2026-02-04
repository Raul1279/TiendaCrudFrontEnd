import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cliente {
  id: number;
  nombre: string;
  apellidos: string;
  direccion: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class ClienteService {

  private apiUrl = 'https://localhost:7077/api/clientes';

  constructor(private http: HttpClient) {}

  GetCliente(): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/`);
  }

  AddCliente(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/AddCliente`, data);
  }
}
