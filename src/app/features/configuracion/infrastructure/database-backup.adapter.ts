import { inject, Injectable } from '@angular/core';
import { DatabaseFacade } from '../../../core/database/database.facade';
import type { BackupOperationResult, BackupPort } from '../domain/backup.port';

@Injectable()
export class DatabaseBackupAdapter implements BackupPort {
  private readonly database = inject(DatabaseFacade);

  export(): Promise<BackupOperationResult> {
    return this.database.exportBackup();
  }

  restore(): Promise<BackupOperationResult> {
    return this.database.restoreBackup();
  }
}