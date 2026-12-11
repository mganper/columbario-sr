import { inject, Injectable } from '@angular/core';
import { generateUuid } from '../../../../core/uuid';
import { NICHO_REPOSITORY } from '../../../nicho/application/nicho.repository.token';
import type { NoticePeriod } from '../../../configuracion/domain/configuration.entity';
import { Finalizacion } from '../../domain/finalizacion.entity';
import { isCessionEndingWithinPeriod } from '../../domain/cession-expiration.policy';
import { FINALIZACION_REPOSITORY } from '../finalizacion.repository.token';

function localDate(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

@Injectable()
export class GenerateFinalizacionesHandler {
  private readonly nichos = inject(NICHO_REPOSITORY);
  private readonly finalizaciones = inject(FINALIZACION_REPOSITORY);

  async execute(today = localDate(), period: NoticePeriod = '1-month'): Promise<void> {
    const nichos = await this.nichos.findAll();
    const createdAt = new Date().toISOString();

    for (const nicho of nichos) {
      if (!isCessionEndingWithinPeriod(nicho.cessionEndDate, today, period)) {
        continue;
      }

      await this.finalizaciones.save(
        Finalizacion.create({
          id: generateUuid(),
          nichoId: nicho.id,
          nichoCode: nicho.code,
          deceasedName: `${nicho.firstName} ${nicho.lastName}`,
          cessionEndDate: nicho.cessionEndDate,
          createdAt,
          viewed: false,
        })
      );
    }
  }
}