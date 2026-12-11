import type { Provider } from '@angular/core';
import { CreateNichoHandler } from './application/commands/create-nicho.handler';
import { DeleteNichoHandler } from './application/commands/delete-nicho.handler';
import { UpdateNichoHandler } from './application/commands/update-nicho.handler';
import { GetNichoHandler } from './application/queries/get-nicho.handler';
import { ListNichosHandler } from './application/queries/list-nichos.handler';
import { NICHO_REPOSITORY } from './application/nicho.repository.token';
import { NichoDatabaseRepository } from './infrastructure/nicho-database.repository';
import { NichoListViewModel } from './presentation/viewmodels/nicho-list.viewmodel';

export const NICHO_PROVIDERS: Provider[] = [
  NichoDatabaseRepository,
  { provide: NICHO_REPOSITORY, useExisting: NichoDatabaseRepository },
  CreateNichoHandler,
  UpdateNichoHandler,
  DeleteNichoHandler,
  ListNichosHandler,
  GetNichoHandler,
  NichoListViewModel,
];
