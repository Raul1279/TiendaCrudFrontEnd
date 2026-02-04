import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://localhost:7077/api/auth';

  constructor(private http: HttpClient) {}

  Login(email: string, password: string) {
    return this.http
      .post<any>('https://localhost:7077/api/auth/login', {
        email,
        password
      })
      .pipe(
        tap(response => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('clienteId', response.clienteId.toString());
        })
      );
  }

  SaveToken(token: string) {
    localStorage.setItem('token', token);
  }

  GetToken(): string | null {
    return localStorage.getItem('token');
  }

  IsLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  Logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('clienteId');
    localStorage.removeItem('cliente');
  }

  GetClienteId(): number | null {
    const id = localStorage.getItem('clienteId');
    return id ? Number(id) : null;
  }
}
