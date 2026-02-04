import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { IndexTiendaComponent } from './components/tienda/index-tienda/index-tienda.component';
import { AuthGuard } from './auth/auth.guard';
import { IndexClienteComponent } from './components/cliente/index-cliente/index-cliente.component';
import { IndexArticuloComponent } from './components/articulo/index-articulo/index-articulo.component';
import { IndexCarritoComponent } from './components/carrito/index-carrito/index-carrito.component';

export const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tiendas'
  },
  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'tiendas',
    component: IndexTiendaComponent,
    canActivate: [AuthGuard]
  },
    {
    path: 'clientes',
    component: IndexClienteComponent,
    canActivate: [AuthGuard]
  },
    {
    path: 'articulos',
    component: IndexArticuloComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'carrito',
    component: IndexCarritoComponent,
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: 'tiendas'
  }
];
