import { inject, Injectable } from '@angular/core';
import type { Nicho } from '../../domain/nicho.entity';
import { NICHO_REPOSITORY } from '../nicho.repository.token';

@Injectable()
export class ListNichosHandler {
  private readonly repository = inject(NICHO_REPOSITORY);

  async execute(): Promise<Nicho[]> {
    return this.repository.findAll();
  }
}
