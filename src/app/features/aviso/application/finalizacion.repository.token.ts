import { InjectionToken } from '@angular/core';
import type { FinalizacionRepository } from '../domain/finalizacion.repository';

export const FINALIZACION_REPOSITORY = new InjectionToken<FinalizacionRepository>(
  'FINALIZACION_REPOSITORY'
);