import { Routes } from '@angular/router';

export const AVISO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./presentation/views/aviso-list.component').then(m => m.AvisoListComponent),
  },
];