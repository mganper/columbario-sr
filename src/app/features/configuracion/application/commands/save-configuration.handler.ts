import { inject, Injectable } from '@angular/core';
import { Configuration, type ConfigurationValues } from '../../domain/configuration.entity';
import { CONFIGURATION_REPOSITORY } from '../configuration.repository.token';

@Injectable()
export class SaveConfigurationHandler {
  private readonly repository = inject(CONFIGURATION_REPOSITORY);

  execute(values: ConfigurationValues): Promise<void> {
    return this.repository.save(Configuration.create(values));
  }
}