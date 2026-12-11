import type { NichoRow } from '../../../../types';
import { Nicho } from '../domain/nicho.entity';

export function toNicho(row: NichoRow): Nicho {
  return Nicho.reconstitute({
    id: row.id,
    code: row.code,
    firstName: row.first_name,
    lastName: row.last_name,
    deathDate: row.death_date,
    entryDate: row.entry_date,
    cessionEndDate: row.cession_end_date,
    contactName: row.contact_name,
    contactPhone: row.contact_phone,
    notes: row.notes,
  });
}

export function toRow(nicho: Nicho): NichoRow {
  const snapshot = nicho.toSnapshot();
  return {
    id: snapshot.id,
    code: snapshot.code,
    first_name: snapshot.firstName,
    last_name: snapshot.lastName,
    death_date: snapshot.deathDate,
    entry_date: snapshot.entryDate,
    cession_end_date: snapshot.cessionEndDate,
    contact_name: snapshot.contactName,
    contact_phone: snapshot.contactPhone,
    notes: snapshot.notes,
  };
}
