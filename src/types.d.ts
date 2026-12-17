export type DbChangeEntity = 'app' | 'nicho' | 'finalizacion';

export interface DbChangePayload {
  entity: DbChangeEntity;
}

export type SqlParam = string | number | null;
export type BackupOperationResult = 'cancelled' | 'completed';

export interface DbWriteResult {
  changes: number;
  lastInsertRowid: number;
}

export interface NichoRow {
  id: string;
  code: string;
  first_name: string;
  last_name: string;
  death_date: string;
  entry_date: string;
  cession_end_date: string;
  contact_name: string;
  contact_phone: string;
  notes: string;
}

export interface ColumbarioApi {
  onChanged: (callback: (payload: DbChangePayload) => void) => () => void;
  query: <T>(sql: string, params: readonly SqlParam[]) => Promise<T[]>;
  execute: (sql: string, params: readonly SqlParam[]) => Promise<DbWriteResult>;
  exportBackup: () => Promise<BackupOperationResult>;
  restoreBackup: () => Promise<BackupOperationResult>;
  setTitleBarTheme: (isDark: boolean) => void;
}

declare global {
  interface Window {
    columbarioApi?: ColumbarioApi;
  }
}
