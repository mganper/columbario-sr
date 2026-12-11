import type { Provider } from '@angular/core';
import { BACKUP_PORT } from './application/backup.port.token';
import { ExportDatabaseBackupHandler } from './application/commands/export-database-backup.handler';
import { RestoreDatabaseBackupHandler } from './application/commands/restore-database-backup.handler';
import { SaveConfigurationHandler } from './application/commands/save-configuration.handler';
import { CONFIGURATION_REPOSITORY } from './application/configuration.repository.token';
import { GetConfigurationHandler } from './application/queries/get-configuration.handler';
import { ConfigurationDatabaseRepository } from './infrastructure/configuration-database.repository';
import { DatabaseBackupAdapter } from './infrastructure/database-backup.adapter';
import { ConfigurationViewModel } from './presentation/viewmodels/configuration.viewmodel';

export const CONFIGURATION_PROVIDERS: Provider[] = [
  ConfigurationDatabaseRepository,
  { provide: CONFIGURATION_REPOSITORY, useExisting: ConfigurationDatabaseRepository },
  DatabaseBackupAdapter,
  { provide: BACKUP_PORT, useExisting: DatabaseBackupAdapter },
  GetConfigurationHandler,
  SaveConfigurationHandler,
  ExportDatabaseBackupHandler,
  RestoreDatabaseBackupHandler,
  ConfigurationViewModel,
];