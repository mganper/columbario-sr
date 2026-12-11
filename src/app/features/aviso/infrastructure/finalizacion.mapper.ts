import { Finalizacion } from '../domain/finalizacion.entity';

export interface FinalizacionRow {
  id: string;
  nicho_id: string;
  nicho_code: string;
  deceased_name: string;
  cession_end_date: string;
  created_at: string;
  viewed: number;
}

export function toFinalizacion(row: FinalizacionRow): Finalizacion {
  return Finalizacion.reconstitute({
    id: row.id,
    nichoId: row.nicho_id,
    nichoCode: row.nicho_code,
    deceasedName: row.deceased_name,
    cessionEndDate: row.cession_end_date,
    createdAt: row.created_at,
    viewed: row.viewed === 1,
  });
}

export function toRow(finalizacion: Finalizacion): Omit<FinalizacionRow, 'viewed'> {
  const snapshot = finalizacion.toSnapshot();
  return {
    id: snapshot.id,
    nicho_id: snapshot.nichoId,
    nicho_code: snapshot.nichoCode,
    deceased_name: snapshot.deceasedName,
    cession_end_date: snapshot.cessionEndDate,
    created_at: snapshot.createdAt,
  };
}