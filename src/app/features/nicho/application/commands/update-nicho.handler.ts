import { inject, Injectable } from '@angular/core';
import { Nicho, type NichoInput } from '../../domain/nicho.entity';
import { NichoError, NichoErrorCode } from '../../domain/nicho.errors';
import { NICHO_REPOSITORY } from '../nicho.repository.token';

@Injectable()
export class UpdateNichoHandler {
  private readonly repository = inject(NICHO_REPOSITORY);

  async execute(id: string, input: NichoInput): Promise<Nicho> {
    const nicho = await this.repository.findById(id);
    if (!nicho) {
      throw new NichoError(NichoErrorCode.NotFound);
    }

    const duplicate = await this.repository.findByCode(input.code.trim());
    if (duplicate && duplicate.id !== id) {
      throw new NichoError(NichoErrorCode.DuplicateCode);
    }

    nicho.update(input);
    await this.repository.save(nicho);
    return nicho;
  }
}
