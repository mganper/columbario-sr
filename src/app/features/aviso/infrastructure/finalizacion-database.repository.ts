import { inject, Injectable } from '@angular/core';
import { DatabaseFacade } from '../../../core/database/database.facade';
import type { Finalizacion } from '../domain/finalizacion.entity';
import type { FinalizacionRepository } from '../domain/finalizacion.repository';
import { toFinalizacion, toRow, type FinalizacionRow } from './finalizacion.mapper';

const COLUMNS =
  'id, nicho_id, nicho_code, deceased_name, cession_end_date, created_at, viewed';

@Injectable()
export class FinalizacionDatabaseRepository implements FinalizacionRepository {
  private readonly database = inject(DatabaseFacade);

  async findAll(): Promise<Finalizacion[]> {
    const rows = await this.database.query<FinalizacionRow>(
      `SELECT ${COLUMNS} FROM finalizaciones WHERE dismissed = 0 ORDER BY cession_end_date, nicho_code`,
      []
    );
    return rows.map(toFinalizacion);
  }

  async save(finalizacion: Finalizacion): Promise<void> {
    const row = toRow(finalizacion);
    await this.database.execute(
      `INSERT OR IGNORE INTO finalizaciones (id, nicho_id, nicho_code, deceased_name, cession_end_date, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [row.id, row.nicho_id, row.nicho_code, row.deceased_name, row.cession_end_date, row.created_at]
    );
  }

  async markAsViewed(id: string): Promise<void> {
    await this.database.execute(
      'UPDATE finalizaciones SET viewed = 1 WHERE id = ? AND viewed = 0 AND dismissed = 0',
      [id]
    );
  }

  async dismiss(id: string): Promise<void> {
    await this.database.execute(
      'UPDATE finalizaciones SET dismissed = 1 WHERE id = ? AND dismissed = 0',
      [id]
    );
  }
}