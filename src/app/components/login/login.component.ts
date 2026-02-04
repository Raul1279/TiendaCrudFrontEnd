import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ClienteService } from '../../services/cliente.service';
import { ClienteFormComponent } from '../cliente/cliente-form/cliente-form.component';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,ClienteFormComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  error = '';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    public clienteService: ClienteService
  ) {

    if (this.auth.IsLoggedIn()) {
      this.router.navigate(['/tiendas']);
    }

    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email,
        ],
      ],
      password: ['', [Validators.required, Validators.minLength(5)]],
    });
  }

  Login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.value;

    this.auth.Login(email, password).subscribe({
      next: () => {
        this.router.navigate(['/tiendas']);
      },
      error: () => {
        this.error = 'Credenciales inválidas';
      },
    });
  }

  CreateUserFromLogin(data: any) {
    this.clienteService.AddCliente(data).subscribe({
      next: () => {
        // opcional: loguear automáticamente después
        this.auth.Login(data.email, data.passwordHash).subscribe(() => {
          this.router.navigate(['/tiendas']);
        });
      },
      error: () => {
        this.error = 'Error al registrar el usuario';
      }
    });
  }

}
