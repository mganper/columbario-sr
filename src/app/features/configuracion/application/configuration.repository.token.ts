import { InjectionToken } from '@angular/core';
import type { ConfigurationRepository } from '../domain/configuration.repository';

export const CONFIGURATION_REPOSITORY = new InjectionToken<ConfigurationRepository>(
  'CONFIGURATION_REPOSITORY'
);