import { inject, Injectable } from '@angular/core';
import { CONFIGURATION_REPOSITORY } from '../configuration.repository.token';
import type { Configuration } from '../../domain/configuration.entity';

@Injectable()
export class GetConfigurationHandler {
  private readonly repository = inject(CONFIGURATION_REPOSITORY);

  execute(): Promise<Configuration> {
    return this.repository.find();
  }
}