import { inject, Injectable } from '@angular/core';
import { DatabaseFacade } from '../../../core/database/database.facade';
import type { Configuration } from '../domain/configuration.entity';
import { ConfigurationError, ConfigurationErrorCode } from '../domain/configuration.errors';
import type { ConfigurationRepository } from '../domain/configuration.repository';
import { toConfiguration, type ConfigurationRow } from './configuration.mapper';

@Injectable()
export class ConfigurationDatabaseRepository implements ConfigurationRepository {
  private readonly database = inject(DatabaseFacade);

  async find(): Promise<Configuration> {
    const [row] = await this.database.query<ConfigurationRow>(
      "SELECT id, notice_period, theme, accent FROM app_settings WHERE id = 'global'",
      []
    );
    if (!row) {
      throw new ConfigurationError(ConfigurationErrorCode.NotFound);
    }
    return toConfiguration(row);
  }

  async save(configuration: Configuration): Promise<void> {
    const values = configuration.toSnapshot();
    await this.database.execute(
      `INSERT INTO app_settings (id, notice_period, theme, accent)
       VALUES ('global', ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         notice_period = excluded.notice_period,
         theme = excluded.theme,
         accent = excluded.accent`,
      [values.noticePeriod, values.theme, values.accent]
    );
  }
}