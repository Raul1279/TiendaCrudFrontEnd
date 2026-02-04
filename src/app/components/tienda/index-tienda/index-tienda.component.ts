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

@Component({
  selector: 'app-index-tiendas',
  templateUrl: './index-tienda.component.html',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule,LoadingComponent],
  standalone: true,
})
export class IndexTiendaComponent implements OnInit {
  tiendas: any[] = [];
  private apiUrl = 'https://localhost:7077/api/tiendas';

  tiendaForm: FormGroup;
  editarForm: FormGroup;
  editarId: number | null = null;

  showAgregarModal = false;
  showEditarModal = false;
  loading = false;

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {

    this.tiendaForm = this.fb.group({
      direccion: ['', [Validators.required, Validators.minLength(10)]],
      sucursal: ['', [Validators.required, Validators.minLength(5)]]
    });

    this.editarForm = this.fb.group({
      direccion: ['', [Validators.required, Validators.minLength(10)]],
      sucursal: ['', [Validators.required, Validators.minLength(5)]],
      tiendaId: Number
    });
  }

  ngOnInit() {
    this.GetAllTiendas();
  }
  AbrirAgregarModal() {
    this.tiendaForm.reset();
    this.showAgregarModal = true;
  }

  AbrirEditarModal(tienda: any) {
    this.editarId = tienda.tiendaId;
    this.editarForm.patchValue({
      tiendaId: tienda.tiendaId,
      direccion: tienda.direccion,
      sucursal: tienda.sucursal,
    });
    this.showEditarModal = true;
  }

  CerrarModal() {
    this.showAgregarModal = false;
    this.showEditarModal = false;
    this.editarId = null;
  }

  GetAllTiendas() {
    this.loading = true;

    this.http.get<any[]>(`${this.apiUrl}/GetAllTiendas`).subscribe({
      next: (data) => {
        this.tiendas = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }


  GetTiendaById(id: number) {
    this.http.get<any>(`${this.apiUrl}/GetTiendaById/${id}`).subscribe({
      next: (data) => {
        this.editarId = data[0].tiendaId;
        this.editarForm.patchValue({
          tiendaId: data[0].tiendaId,
          sucursal: data[0].sucursal,
          direccion: data[0].direccion,
        });
      },
      error: (err) => Swal.fire('Error', err.message, 'error'),
    });
  }

  UpdateTienda() {
    if (!this.editarForm.valid || this.editarId === null) {
      return
    };
    this.http
      .put(
        `${this.apiUrl}/UpdateTienda/${this.editarId}`,
        this.editarForm.value,
      )
      .subscribe({
        next: (res: any) => {
          Swal.fire('Actualizado', res.message, 'success');
          this.GetAllTiendas();
          this.editarId = null;
          this.editarForm.reset();
          this.CerrarModal();
        },
        error: (err) => Swal.fire('Error', err.message, 'error'),
      });
  }

  AddTienda() {
    if (!this.tiendaForm.valid) {
      return;
    }

    this.http
      .post(`${this.apiUrl}/AddTienda`, this.tiendaForm.value)
      .subscribe({
        next: (res: any) => {
          Swal.fire('Agregado', res.message, 'success');
          this.GetAllTiendas();
          this.tiendaForm.reset();
          this.CerrarModal();
        },
        error: (err) => Swal.fire('Error', err.message, 'error'),
      });
  }

  DeleteTienda(id: number) {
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
        this.http.delete(`${this.apiUrl}/DeleteTienda/${id}`).subscribe({
          next: (res: any) => {
            Swal.fire('Eliminado', res.message, 'success');
            this.GetAllTiendas();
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
