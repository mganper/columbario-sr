import { Routes } from '@angular/router';
import { NICHO_PROVIDERS } from './nicho.providers';

export const NICHO_ROUTES: Routes = [
  {
    path: '',
    providers: NICHO_PROVIDERS,
    loadComponent: () =>
      import('./presentation/views/nicho-list.component').then(m => m.NichoListComponent),
  },
];
