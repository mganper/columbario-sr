import { InjectionToken } from '@angular/core';
import type { NichoRepository } from '../domain/nicho.repository';

export const NICHO_REPOSITORY = new InjectionToken<NichoRepository>('NICHO_REPOSITORY');
