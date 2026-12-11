import { inject, Injectable } from '@angular/core';
import type { Nicho } from '../../domain/nicho.entity';
import { NICHO_REPOSITORY } from '../nicho.repository.token';

@Injectable()
export class GetNichoHandler {
  private readonly repository = inject(NICHO_REPOSITORY);

  async execute(id: string): Promise<Nicho | null> {
    return this.repository.findById(id);
  }
}
