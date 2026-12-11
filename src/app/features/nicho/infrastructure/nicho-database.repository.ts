import { inject, Injectable } from '@angular/core';
import { DatabaseFacade } from '../../../core/database/database.facade';
import type { NichoRow } from '../../../../types';
import type { Nicho } from '../domain/nicho.entity';
import type { NichoRepository } from '../domain/nicho.repository';
import { toNicho, toRow } from './nicho.mapper';

const COLUMNS =
  'id, code, first_name, last_name, death_date, entry_date, cession_end_date, contact_name, contact_phone, notes';

const INSERT_SQL = `
  INSERT INTO nichos (${COLUMNS})
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    code = excluded.code,
    first_name = excluded.first_name,
    last_name = excluded.last_name,
    death_date = excluded.death_date,
    entry_date = excluded.entry_date,
    cession_end_date = excluded.cession_end_date,
    contact_name = excluded.contact_name,
    contact_phone = excluded.contact_phone,
    notes = excluded.notes
`;

@Injectable()
export class NichoDatabaseRepository implements NichoRepository {
  private readonly database = inject(DatabaseFacade);

  async findAll(): Promise<Nicho[]> {
    const rows = await this.database.query<NichoRow>(
      `SELECT ${COLUMNS} FROM nichos ORDER BY code`,
      []
    );
    return rows.map(toNicho);
  }

  async findById(id: string): Promise<Nicho | null> {
    const rows = await this.database.query<NichoRow>(
      `SELECT ${COLUMNS} FROM nichos WHERE id = ?`,
      [id]
    );
    return rows.length > 0 ? toNicho(rows[0]) : null;
  }

  async findByCode(code: string): Promise<Nicho | null> {
    const rows = await this.database.query<NichoRow>(
      `SELECT ${COLUMNS} FROM nichos WHERE code = ?`,
      [code]
    );
    return rows.length > 0 ? toNicho(rows[0]) : null;
  }

  async save(nicho: Nicho): Promise<void> {
    const row = toRow(nicho);
    await this.database.execute(INSERT_SQL, [
      row.id,
      row.code,
      row.first_name,
      row.last_name,
      row.death_date,
      row.entry_date,
      row.cession_end_date,
      row.contact_name,
      row.contact_phone,
      row.notes,
    ]);
  }

  async delete(id: string): Promise<void> {
    await this.database.execute('DELETE FROM nichos WHERE id = ?', [id]);
  }
}
