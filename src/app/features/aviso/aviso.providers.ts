import type { Provider } from '@angular/core';
import { DismissFinalizacionHandler } from './application/commands/dismiss-finalizacion.handler';
import { GenerateFinalizacionesHandler } from './application/commands/generate-finalizaciones.handler';
import { MarkFinalizacionViewedHandler } from './application/commands/mark-finalizacion-viewed.handler';
import { ListFinalizacionesHandler } from './application/queries/list-finalizaciones.handler';
import { FINALIZACION_REPOSITORY } from './application/finalizacion.repository.token';
import { FinalizacionDatabaseRepository } from './infrastructure/finalizacion-database.repository';
import { AvisoListViewModel } from './presentation/viewmodels/aviso-list.viewmodel';

export const AVISO_PROVIDERS: Provider[] = [
  FinalizacionDatabaseRepository,
  { provide: FINALIZACION_REPOSITORY, useExisting: FinalizacionDatabaseRepository },
  GenerateFinalizacionesHandler,
  ListFinalizacionesHandler,
  MarkFinalizacionViewedHandler,
  DismissFinalizacionHandler,
  AvisoListViewModel,
];