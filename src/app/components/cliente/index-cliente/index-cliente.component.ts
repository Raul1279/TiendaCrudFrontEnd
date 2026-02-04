import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import Swal from 'sweetalert2';
import { LoadingComponent } from '../../shared/loading/loading.component';
import { ClienteService } from '../../../services/cliente.service';
import { ClienteFormComponent } from '../cliente-form/cliente-form.component';

@Component({
  selector: 'app-index-cliente',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule, LoadingComponent,ClienteFormComponent],
  templateUrl: './index-cliente.component.html',
  styleUrl: './index-cliente.component.css',
})
export class IndexClienteComponent implements OnInit {
  clientes: any[] = [];
  private apiUrl = 'https://localhost:7077/api/clientes';

  clienteForm: FormGroup;
  editarForm: FormGroup;
  editarId: number | null = null;
  loading = false;

  showAgregarModal = false;
  showEditarModal = false;

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
    private clienteService: ClienteService
  ) {
    this.clienteForm = this.fb.group({
      nombre: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      direccion: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      passwordHash: ['', [Validators.required, Validators.minLength(5)]],
    });

    this.editarForm = this.fb.group({
      nombre: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      direccion: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      passwordHash: ['', [Validators.required, Validators.minLength(5)]],
      clienteId: Number,
    });
  }

  ngOnInit() {
    this.GetAllClientes();
  }

  GetAllClientes() {
    this.loading = true;
    this.http.get<any[]>(`${this.apiUrl}/GetAllClientes`).subscribe((data) => {
      this.clientes = data;
        this.loading = false;
    });
  }

  AbrirAgregarModal() {
    this.clienteForm.reset();
    this.showAgregarModal = true;
  }

  AbrirEditarModal(cliente: any) {
    this.editarId = cliente.clienteId;
    this.editarForm.patchValue({
      clienteId: cliente.clienteId,
      nombre: cliente.nombre,
      apellidos: cliente.apellidos,
      direccion: cliente.direccion,
      email: cliente.email,
      passwordHash: cliente.passwordHash
    });
    this.showEditarModal = true;
  }

  CerrarModal() {
    this.showAgregarModal = false;
    this.showEditarModal = false;
    this.editarId = null;
  }

  GetClienteById(id: number) {
    this.http.get<any>(`${this.apiUrl}/GetClienteById/${id}`).subscribe({
      next: (data) => {
        this.editarId = data[0].clienteId;
        this.editarForm.patchValue({
          clienteId: data[0].clienteId,
          nombre: data[0].nombre,
          apellidos: data[0].apellidos,
          direccion: data[0].direccion,
          email: data[0].email,
          passwordHash: data[0].passwordHash
        });
      },
      error: (err) => Swal.fire('Error', err.message, 'error'),
    });
  }

  UpdateCliente() {
    if (!this.editarForm.valid || this.editarId === null) {
      return;
    }
    this.http
      .put(
        `${this.apiUrl}/UpdateCliente/${this.editarId}`,
        this.editarForm.value,
      )
      .subscribe({
        next: (res: any) => {
          Swal.fire('Actualizado', res.message, 'success');
          this.GetAllClientes();
          this.editarId = null;
          this.editarForm.reset();
          this.CerrarModal();
        },
        error: (err) => Swal.fire('Error', err.message, 'error'),
      });
  }

  AddCliente(data: any) {
    this.clienteService.AddCliente(data).subscribe(() => {
      this.CerrarModal();
      this.GetAllClientes();
    });
  }
  

  DeleteCliente(id: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.http.delete(`${this.apiUrl}/DeleteCliente/${id}`).subscribe({
          next: (res: any) => {
            this.clientes = this.clientes.filter((t) => t.id !== id);
            Swal.fire('Eliminado', res.message, 'success');
            this.GetAllClientes();
          },
          error: (err) => Swal.fire('Error', err.message, 'error'),
        });
      }
    });
  }

  CancellEdition() {
    this.editarId = null;
    this.editarForm.reset();
  }
}
