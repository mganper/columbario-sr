import { TestBed } from '@angular/core/testing';
import { Nicho, type NichoInput } from '../domain/nicho.entity';
import { NichoError, NichoErrorCode } from '../domain/nicho.errors';
import type { NichoRepository } from '../domain/nicho.repository';
import { CreateNichoHandler } from './commands/create-nicho.handler';
import { DeleteNichoHandler } from './commands/delete-nicho.handler';
import { UpdateNichoHandler } from './commands/update-nicho.handler';
import { ListNichosHandler } from './queries/list-nichos.handler';
import { NICHO_REPOSITORY } from './nicho.repository.token';

class FakeNichoRepository implements NichoRepository {
  readonly items: Nicho[] = [];

  async findAll(): Promise<Nicho[]> {
    return [...this.items];
  }

  async findById(id: string): Promise<Nicho | null> {
    return this.items.find(nicho => nicho.id === id) ?? null;
  }

  async findByCode(code: string): Promise<Nicho | null> {
    return this.items.find(nicho => nicho.code === code) ?? null;
  }

  async save(nicho: Nicho): Promise<void> {
    const index = this.items.findIndex(item => item.id === nicho.id);
    if (index >= 0) {
      this.items[index] = nicho;
    } else {
      this.items.push(nicho);
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex(item => item.id === id);
    if (index >= 0) {
      this.items.splice(index, 1);
    }
  }
}

function validInput(): NichoInput {
  return {
    code: 'A-12',
    firstName: 'María',
    lastName: 'García López',
    deathDate: '2020-05-10',
    entryDate: '2020-05-12',
    cessionEndDate: '2040-05-12',
    contactName: 'Juan García',
    contactPhone: '612345678',
    notes: '',
  };
}

describe('Handlers de Nicho', () => {
  let repository: FakeNichoRepository;

  beforeEach(() => {
    repository = new FakeNichoRepository();
    TestBed.configureTestingModule({
      providers: [
        CreateNichoHandler,
        UpdateNichoHandler,
        DeleteNichoHandler,
        ListNichosHandler,
        { provide: NICHO_REPOSITORY, useValue: repository },
      ],
    });
  });

  it('crea un nicho y lo guarda', async () => {
    const created = await TestBed.inject(CreateNichoHandler).execute(validInput());

    expect(created.id).toBeTruthy();
    expect(repository.items.length).toBe(1);
    expect(repository.items[0].code).toBe('A-12');
  });

  it('rechaza crear un nicho con un código ya existente', async () => {
    await TestBed.inject(CreateNichoHandler).execute(validInput());

    await expectAsync(
      TestBed.inject(CreateNichoHandler).execute(validInput())
    ).toBeRejectedWithError(NichoError, NichoErrorCode.DuplicateCode);
  });

  it('actualiza un nicho existente', async () => {
    const created = await TestBed.inject(CreateNichoHandler).execute(validInput());

    await TestBed.inject(UpdateNichoHandler).execute(created.id, {
      ...validInput(),
      firstName: 'Ana',
    });

    expect(repository.items[0].firstName).toBe('Ana');
  });

  it('rechaza actualizar un nicho que no existe', async () => {
    await expectAsync(
      TestBed.inject(UpdateNichoHandler).execute('no-existe', validInput())
    ).toBeRejectedWithError(NichoError, NichoErrorCode.NotFound);
  });

  it('elimina un nicho existente', async () => {
    const created = await TestBed.inject(CreateNichoHandler).execute(validInput());

    await TestBed.inject(DeleteNichoHandler).execute(created.id);

    expect(repository.items.length).toBe(0);
  });

  it('lista los nichos disponibles', async () => {
    await TestBed.inject(CreateNichoHandler).execute(validInput());

    const nichos = await TestBed.inject(ListNichosHandler).execute();

    expect(nichos.length).toBe(1);
  });
});
