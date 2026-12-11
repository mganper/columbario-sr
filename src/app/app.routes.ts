import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/infrastructure/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'nichos',
        pathMatch: 'full',
      },
      {
        path: 'nichos',
        loadChildren: () => import('./features/nicho/nicho.routes').then(m => m.NICHO_ROUTES),
      },
      {
        path: 'avisos',
        loadChildren: () => import('./features/aviso/aviso.routes').then(m => m.AVISO_ROUTES),
      },
      {
        path: 'configuracion',
        loadChildren: () =>
          import('./features/configuracion/configuracion.routes').then(m => m.CONFIGURATION_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
