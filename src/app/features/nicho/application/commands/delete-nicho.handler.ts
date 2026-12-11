import { inject, Injectable } from '@angular/core';
import { NichoError, NichoErrorCode } from '../../domain/nicho.errors';
import { NICHO_REPOSITORY } from '../nicho.repository.token';

@Injectable()
export class DeleteNichoHandler {
  private readonly repository = inject(NICHO_REPOSITORY);

  async execute(id: string): Promise<void> {
    const nicho = await this.repository.findById(id);
    if (!nicho) {
      throw new NichoError(NichoErrorCode.NotFound);
    }
    await this.repository.delete(id);
  }
}
