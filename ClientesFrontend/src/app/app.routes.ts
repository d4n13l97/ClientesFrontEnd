import { Routes } from '@angular/router';
import { ClientSearchComponent } from './views/client-search.component/client-search.component';

export const routes: Routes = [
  { path: '', component: ClientSearchComponent }, // ruta por defecto
  { path: '**', redirectTo: '' } // fallback a inicio
];
