import { firstValueFrom } from 'rxjs';
import { inject, Injectable, signal } from '@angular/core';
import { GenerateFinalizacionesHandler } from '../../../aviso/application/commands/generate-finalizaciones.handler';
import { ConfirmationService } from '../../../../shared/infrastructure/confirmation.service';
import { NotificationService } from '../../../../shared/infrastructure/notification.service';
import { ThemeService } from '../../../../core/theme.service';
import { T } from '../../../../l10n/es';
import {
  ACCENT_COLORS,
  DEFAULT_CONFIGURATION,
  NOTICE_PERIODS,
  THEME_MODES,
  type AccentColor,
  type ConfigurationValues,
  type NoticePeriod,
  type ThemeMode,
} from '../../domain/configuration.entity';
import { ExportDatabaseBackupHandler } from '../../application/commands/export-database-backup.handler';
import { RestoreDatabaseBackupHandler } from '../../application/commands/restore-database-backup.handler';
import { SaveConfigurationHandler } from '../../application/commands/save-configuration.handler';
import { GetConfigurationHandler } from '../../application/queries/get-configuration.handler';

@Injectable()
export class ConfigurationViewModel {
  readonly settings = signal<ConfigurationValues>({ ...DEFAULT_CONFIGURATION });
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly backupBusy = signal(false);
  readonly noticePeriodOptions = NOTICE_PERIODS.map(value => ({
    value,
    label: T.configuration.noticePeriods[value],
  }));
  readonly themeOptions = THEME_MODES.map(value => ({
    value,
    label: T.configuration.themes[value],
  }));
  readonly accentOptions = ACCENT_COLORS.map(value => ({
    value,
    label: T.configuration.accents[value],
  }));

  private readonly getConfiguration = inject(GetConfigurationHandler);
  private readonly saveConfiguration = inject(SaveConfigurationHandler);
  private readonly exportBackupHandler = inject(ExportDatabaseBackupHandler);
  private readonly restoreBackupHandler = inject(RestoreDatabaseBackupHandler);
  private readonly generateFinalizaciones = inject(GenerateFinalizacionesHandler);
  private readonly theme = inject(ThemeService);
  private readonly notifications = inject(NotificationService);
  private readonly confirmation = inject(ConfirmationService);

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const settings = (await this.getConfiguration.execute()).toSnapshot();
      this.settings.set(settings);
      this.theme.apply(settings.theme, settings.accent);
    } catch {
      this.notifications.error(T.configuration.errors.load);
    } finally {
      this.loading.set(false);
    }
  }

  setNoticePeriod(noticePeriod: NoticePeriod): void {
    this.settings.update(settings => ({ ...settings, noticePeriod }));
  }

  setTheme(theme: ThemeMode): void {
    this.settings.update(settings => ({ ...settings, theme }));
  }

  setAccent(accent: AccentColor): void {
    this.settings.update(settings => ({ ...settings, accent }));
  }

  async save(): Promise<void> {
    this.saving.set(true);
    const settings = this.settings();
    try {
      await this.saveConfiguration.execute(settings);
      this.theme.apply(settings.theme, settings.accent);
      this.notifications.success(T.configuration.messages.saved);
      try {
        await this.generateFinalizaciones.execute(undefined, settings.noticePeriod);
      } catch {
        this.notifications.error(T.aviso.errors.startup);
      }
    } catch {
      this.notifications.error(T.configuration.errors.save);
    } finally {
      this.saving.set(false);
    }
  }

  async exportBackup(): Promise<void> {
    this.backupBusy.set(true);
    try {
      const result = await this.exportBackupHandler.execute();
      if (result === 'completed') {
        this.notifications.success(T.configuration.messages.backupExported);
      }
    } catch {
      this.notifications.error(T.configuration.errors.backupExport);
    } finally {
      this.backupBusy.set(false);
    }
  }

  async restoreBackup(): Promise<void> {
    const confirmed = await firstValueFrom(
      this.confirmation.confirm({
        title: T.configuration.backup.confirmTitle,
        message: T.configuration.backup.confirmMessage,
        confirmText: T.configuration.backup.restore,
      })
    );
    if (!confirmed) {
      return;
    }

    this.backupBusy.set(true);
    try {
      const result = await this.restoreBackupHandler.execute();
      if (result === 'completed') {
        await this.load();
        try {
          await this.generateFinalizaciones.execute(undefined, this.settings().noticePeriod);
        } catch {
          this.notifications.error(T.aviso.errors.startup);
        }
        this.notifications.success(T.configuration.messages.backupRestored);
      }
    } catch {
      this.notifications.error(T.configuration.errors.backupRestore);
    } finally {
      this.backupBusy.set(false);
    }
  }
}