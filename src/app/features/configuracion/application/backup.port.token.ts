import { InjectionToken } from '@angular/core';
import type { BackupPort } from '../domain/backup.port';

export const BACKUP_PORT = new InjectionToken<BackupPort>('BACKUP_PORT');