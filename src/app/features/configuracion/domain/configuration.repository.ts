import type { Configuration } from './configuration.entity';

export interface ConfigurationRepository {
  find(): Promise<Configuration>;
  save(configuration: Configuration): Promise<void>;
}