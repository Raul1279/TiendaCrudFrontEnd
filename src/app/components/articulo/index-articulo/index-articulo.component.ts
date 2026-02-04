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
  selector: 'app-index-articulo',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    LoadingComponent,
  ],
  templateUrl: './index-articulo.component.html',
  styleUrl: './index-articulo.component.css',
})
export class IndexArticuloComponent {
  articulos: any[] = [];
  tiendas: any[] = [];
  imagenError: boolean = false;
  private apiUrl = 'https://localhost:7077/api/articulos';
  private apiUrlCliente = 'https://localhost:7077/api/clientes';
  loading = false;

  clienteId = Number(localStorage.getItem('clienteId'));

  articuloForm: FormGroup;
  editarForm: FormGroup;
  editarId: number | null = null;

  showAgregarModal = false;
  showEditarModal = false;

  constructor(
    private http: HttpClient,
    private fb: FormBuilder,
  ) {
    this.articuloForm = this.fb.group({
      codigo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required]],
      precio: ['', [Validators.required]],
      imagenUrl: [
        '',
        [
          Validators.required,
          Validators.pattern(/(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))/i),
        ],
      ],
      stock: ['', [Validators.required]],
      tiendaId: [0, [Validators.required]],
    });

    this.editarForm = this.fb.group({
      articuloId: ['', [Validators.required]],
      codigo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required]],
      precio: ['', [Validators.required]],
      imagenUrl: [
        '',
        [
          Validators.required,
          Validators.pattern(/(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))/i),
        ],
      ],
      stock: ['', [Validators.required]],
      tiendaId: [0, [Validators.required]],
    });
  }

  ngOnInit() {
    this.GetAllArticulos();
    this.GetTiendas();
  }
  AbrirAgregarModal() {
    this.articuloForm.reset();
    this.showAgregarModal = true;
  }

  AbrirEditarModal(articulo: any) {
    this.editarId = articulo.articuloId;
    this.editarForm.patchValue({
      articuloId: articulo.articuloId,
      codigo: articulo.codigo,
      descripcion: articulo.descripcion,
      precio: articulo.precio,
      stock: articulo.stock,
      imagenUrl: articulo.imagenUrl,
      tiendaId: articulo.tiendaId,
    });
    this.showEditarModal = true;
  }

  CerrarModal() {
    this.showAgregarModal = false;
    this.showEditarModal = false;
    this.editarId = null;
  }

  GetAllArticulos() {
    this.loading = true;

    this.http.get<any[]>(`${this.apiUrl}/GetAllArticulos`).subscribe((data) => {
      this.articulos = data;
      this.loading = false;
    });
  }

  GetTiendas() {
    this.http
      .get<any[]>('https://localhost:7077/api/tiendas/GetAllTiendas')
      .subscribe({
        next: (data) => (this.tiendas = data),
        error: (err) => console.error(err),
      });
  }

  GetArticuloById(id: number) {
    this.http.get<any>(`${this.apiUrl}/GetArticuloById/${id}`).subscribe({
      next: (data) => {
        this.editarId = data[0].articuloId;
        this.editarForm.patchValue({
          articuloId: data[0].articuoId,
          codigo: data[0].codigo,
          descripcion: data[0].descripcion,
          precio: data[0].precio,
          stock: data[0].stock,
          imagenUrl: data[0].imagenUrl,
          tiendaId: data[0].tiendaId,
        });
      },
      error: (err) => Swal.fire('Error', err.message, 'error'),
    });
  }

  UpdateArticulo() {
    if (!this.editarForm.valid || this.editarId === null) {
      return;
    }

    this.editarForm.value['precio'] = String(this.editarForm.value['precio']);
    this.editarForm.value['tiendaId'] = Number(
      this.editarForm.value['tiendaId'],
    );

    this.http
      .put(
        `${this.apiUrl}/UpdateArticulo/${this.editarId}`,
        this.editarForm.value,
      )
      .subscribe({
        next: (res: any) => {
          Swal.fire('Actualizado', res.message, 'success');
          this.GetAllArticulos();
          this.editarId = null;
          this.editarForm.reset();
          this.CerrarModal();
        },
        error: (err) => Swal.fire('Error', err.message, 'error'),
      });
  }

  AddArticulo() {
    if (!this.articuloForm.valid) {
      return;
    }

    this.articuloForm.value['precio'] = String(
      this.articuloForm.value['precio'],
    );
    this.articuloForm.value['tiendaId'] = Number(
      this.articuloForm.value['tiendaId'],
    );

    this.http
      .post(`${this.apiUrl}/AddArticulo`, this.articuloForm.value)
      .subscribe({
        next: (res: any) => {
          Swal.fire('Agregado', res.message, 'success');
          this.GetAllArticulos();
          this.articuloForm.reset();
          this.CerrarModal();
        },
        error: (err) => {
          Swal.fire('Error', err.message, 'error');
        },
      });
  }

  DeleteArticulo(id: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.http.delete(`${this.apiUrl}/DeleteArticulo/${id}`).subscribe({
          next: (res: any) => {
            Swal.fire('Eliminado', res.message, 'success');
            this.GetAllArticulos();
          },
          error: (err) => Swal.fire('Error', err.message, 'error'),
        });
      }
    });
  }

  AddAlCarrito(articuloId: number) {
    this.http
      .post(`${this.apiUrlCliente}/AddArticuloToCarrito`, {
        clienteId: this.clienteId,
        articuloId,
        cantidad: 1,
      })
      .subscribe({
        next: (res: any) => {
          debugger;
          Swal.fire('Success', res.message, 'success');
        },
        error: (err) => Swal.fire('Error', err.message, 'error'),
      });
  }

  CancellEdition() {
    this.editarId = null;
    this.editarForm.reset();
  }
}
