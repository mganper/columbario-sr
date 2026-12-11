import type { Routes } from '@angular/router';

export const CONFIGURATION_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/views/configuration.component').then(m => m.ConfigurationComponent),
  },
];