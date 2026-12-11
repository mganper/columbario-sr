import { inject, Injectable } from '@angular/core';
import type { Finalizacion } from '../../domain/finalizacion.entity';
import { FINALIZACION_REPOSITORY } from '../finalizacion.repository.token';

@Injectable()
export class ListFinalizacionesHandler {
  private readonly repository = inject(FINALIZACION_REPOSITORY);

  async execute(): Promise<Finalizacion[]> {
    return this.repository.findAll();
  }
}