import { Injectable } from '@angular/core';
import type { BackupOperationResult, DbChangePayload, DbWriteResult, SqlParam } from '../../../types';

@Injectable({ providedIn: 'root' })
export class DatabaseFacade {
  private readonly api = window.columbarioApi;

  get isAvailable(): boolean {
    return this.api !== undefined;
  }

  onChanged(callback: (payload: DbChangePayload) => void): () => void {
    return this.assertApi().onChanged(callback);
  }

  query<T>(sql: string, params: readonly SqlParam[] = []): Promise<T[]> {
    return this.assertApi().query<T>(sql, params);
  }

  execute(sql: string, params: readonly SqlParam[] = []): Promise<DbWriteResult> {
    return this.assertApi().execute(sql, params);
  }

  exportBackup(): Promise<BackupOperationResult> {
    return this.assertApi().exportBackup();
  }

  restoreBackup(): Promise<BackupOperationResult> {
    return this.assertApi().restoreBackup();
  }

  private assertApi(): NonNullable<Window['columbarioApi']> {
    if (!this.api) {
      throw new Error('La API de base de datos no está disponible. Ejecuta la app en Electron.');
    }
    return this.api;
  }
}
