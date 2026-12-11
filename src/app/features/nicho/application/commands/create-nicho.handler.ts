import { inject, Injectable } from '@angular/core';
import { generateUuid } from '../../../../core/uuid';
import { Nicho, type NichoInput } from '../../domain/nicho.entity';
import { NichoError, NichoErrorCode } from '../../domain/nicho.errors';
import { NICHO_REPOSITORY } from '../nicho.repository.token';

@Injectable()
export class CreateNichoHandler {
  private readonly repository = inject(NICHO_REPOSITORY);

  async execute(input: NichoInput): Promise<Nicho> {
    const existing = await this.repository.findByCode(input.code.trim());
    if (existing) {
      throw new NichoError(NichoErrorCode.DuplicateCode);
    }

    const nicho = Nicho.create(generateUuid(), input);
    await this.repository.save(nicho);
    return nicho;
  }
}
