import { Configuration } from '../domain/configuration.entity';

export interface ConfigurationRow {
  id: string;
  notice_period: string;
  theme: string;
  accent: string;
}

export function toConfiguration(row: ConfigurationRow): Configuration {
  return Configuration.create({
    noticePeriod: row.notice_period,
    theme: row.theme,
    accent: row.accent,
  });
}