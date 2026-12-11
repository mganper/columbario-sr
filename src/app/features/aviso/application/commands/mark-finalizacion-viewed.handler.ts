import { inject, Injectable } from '@angular/core';
import { FINALIZACION_REPOSITORY } from '../finalizacion.repository.token';

@Injectable()
export class MarkFinalizacionViewedHandler {
  private readonly repository = inject(FINALIZACION_REPOSITORY);

  async execute(id: string): Promise<void> {
    await this.repository.markAsViewed(id);
  }
}