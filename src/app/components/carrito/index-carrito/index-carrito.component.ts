import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { LoadingComponent } from '../../shared/loading/loading.component';

@Component({
  selector: 'app-index-carrito',
  standalone: true,
  imports: [HttpClientModule, CommonModule, LoadingComponent],
  templateUrl: './index-carrito.component.html',
  styleUrl: './index-carrito.component.css',
})
export class IndexCarritoComponent implements OnInit {
  private apiUrl = 'https://localhost:7077/api/clientes';

  clienteId = Number(localStorage.getItem('clienteId'));
  carrito: any[] = [];
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.GetCarrito();
  }

  GetCarrito() {
    this.loading = true;

    this.http
      .get<any[]>(`${this.apiUrl}/GetArticulosByCliente/${this.clienteId}`)
      .subscribe({
        next: (data) => {
          this.carrito = data;
          this.loading = false;
        },
        error: (err) => {
          this.loading = false;
          console.error(err);
        },
      });
  }

  DeleteArticulo(articuloId: number) {
    Swal.fire({
      title: '¿Estás seguro?',
      text: 'Este artículo se eliminará del carrito',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.http
          .delete<any>(
            `${this.apiUrl}/DeleteArticuloFromCarrito?clienteId=${this.clienteId}&articuloId=${articuloId}`,
          )
          .subscribe({
            next: (res) => {
              Swal.fire('Eliminado', res.message, 'success');
              this.GetCarrito();
            },
            error: (err) => {
              Swal.fire('Error', err.message || 'Ocurrió un error', 'error');
            },
          });
      }
    });
  }

  PagarCarrito() {
      this.loading = true;

    Swal.fire({
      title: '¿Confirmar pago?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, pagar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
    }).then((result) => {
      if (result.isConfirmed) {
        this.http
          .post(`${this.apiUrl}/PagarCarrito`, { clienteId: this.clienteId })
          .subscribe({
            next: (res: any) => {
              Swal.fire('Success', res.message, 'success');
              this.GetCarrito();
              this.loading = false;
            },
            error: (err: any) => {
              Swal.fire('Error', err.message, 'error')
              this.loading = false;        
            }
          });
      }
    });
          this.loading = false;

  }

  GetTotal(): number {
    return this.carrito.reduce(
      (acc: number, a: any) => acc + a.precio * a.cantidad,
      0,
    );
  }
}
