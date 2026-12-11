import { inject, Injectable } from '@angular/core';
import { BACKUP_PORT } from '../backup.port.token';
import type { BackupOperationResult } from '../../domain/backup.port';

@Injectable()
export class RestoreDatabaseBackupHandler {
  private readonly backup = inject(BACKUP_PORT);

  execute(): Promise<BackupOperationResult> {
    return this.backup.restore();
  }
}