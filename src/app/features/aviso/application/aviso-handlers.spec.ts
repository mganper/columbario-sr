import { TestBed } from '@angular/core/testing';
import { Nicho, type NichoInput } from '../../nicho/domain/nicho.entity';
import type { NichoRepository } from '../../nicho/domain/nicho.repository';
import { NICHO_REPOSITORY } from '../../nicho/application/nicho.repository.token';
import { Finalizacion } from '../domain/finalizacion.entity';
import type { FinalizacionRepository } from '../domain/finalizacion.repository';
import { FINALIZACION_REPOSITORY } from './finalizacion.repository.token';
import { GenerateFinalizacionesHandler } from './commands/generate-finalizaciones.handler';

class FakeNichoRepository implements NichoRepository {
  constructor(private readonly items: Nicho[]) {}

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
    this.items.push(nicho);
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex(nicho => nicho.id === id);
    if (index >= 0) {
      this.items.splice(index, 1);
    }
  }
}

class FakeFinalizacionRepository implements FinalizacionRepository {
  readonly items: Finalizacion[] = [];
  private readonly existingKeys = new Set<string>();

  async findAll(): Promise<Finalizacion[]> {
    return [...this.items];
  }

  async save(finalizacion: Finalizacion): Promise<void> {
    const key = `${finalizacion.nichoId}:${finalizacion.cessionEndDate}`;
    if (!this.existingKeys.has(key)) {
      this.existingKeys.add(key);
      this.items.push(finalizacion);
    }
  }

  async markAsViewed(id: string): Promise<void> {
    this.items.find(item => item.id === id)?.markAsViewed();
  }

  async dismiss(_id: string): Promise<void> {}
}

function nichoInput(code: string, cessionEndDate: string): NichoInput {
  return {
    code,
    firstName: 'María',
    lastName: 'García López',
    deathDate: '2020-05-10',
    entryDate: '2020-05-12',
    cessionEndDate,
    contactName: 'Juan García',
    contactPhone: '612345678',
    notes: '',
  };
}

describe('GenerateFinalizacionesHandler', () => {
  let finalizaciones: FakeFinalizacionRepository;
  let nichos: FakeNichoRepository;

  beforeEach(() => {
    finalizaciones = new FakeFinalizacionRepository();
    nichos = new FakeNichoRepository([
      Nicho.create('hoy', nichoInput('A-01', '2026-01-31')),
      Nicho.create('limite', nichoInput('A-02', '2026-02-28')),
      Nicho.create('vencido', nichoInput('A-03', '2026-01-30')),
      Nicho.create('posterior', nichoInput('A-04', '2026-03-01')),
    ]);

    TestBed.configureTestingModule({
      providers: [
        GenerateFinalizacionesHandler,
        { provide: NICHO_REPOSITORY, useValue: nichos },
        { provide: FINALIZACION_REPOSITORY, useValue: finalizaciones },
      ],
    });
  });

  it('genera avisos solo para cesiones que vencen dentro del mes', async () => {
    await TestBed.inject(GenerateFinalizacionesHandler).execute('2026-01-31');

    expect(finalizaciones.items.map(item => item.nichoCode)).toEqual(['A-01', 'A-02']);
  });

  it('no duplica avisos al volver a ejecutarse', async () => {
    const handler = TestBed.inject(GenerateFinalizacionesHandler);

    await handler.execute('2026-01-31');
    await handler.execute('2026-01-31');

    expect(finalizaciones.items.length).toBe(2);
  });

  it('genera avisos según el periodo configurable', async () => {
    await TestBed.inject(GenerateFinalizacionesHandler).execute('2026-01-31', '2-months');

    expect(finalizaciones.items.map(item => item.nichoCode)).toEqual(['A-01', 'A-02', 'A-04']);
  });
});