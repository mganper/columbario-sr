import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { T } from '../../../../l10n/es';
import { Finalizacion } from '../../domain/finalizacion.entity';
import { AvisoListComponent } from './aviso-list.component';
import { AvisoListViewModel } from '../viewmodels/aviso-list.viewmodel';

describe('AvisoListComponent', () => {
  const finalizacion = Finalizacion.create({
    id: 'finalizacion-1',
    nichoId: 'nicho-1',
    nichoCode: 'A-01',
    deceasedName: 'María García',
    cessionEndDate: '2026-02-28',
    createdAt: '2026-01-31T12:00:00.000Z',
    viewed: false,
  });
  let markedAsViewed: Finalizacion | null;
  let viewModel: {
    isLoading: ReturnType<typeof signal<boolean>>;
    finalizaciones: ReturnType<typeof signal<readonly Finalizacion[]>>;
    markAsViewed: (item: Finalizacion) => void;
    dismiss: (item: Finalizacion) => void;
  };

  beforeEach(async () => {
    markedAsViewed = null;
    viewModel = {
      isLoading: signal(false),
      finalizaciones: signal<readonly Finalizacion[]>([finalizacion]),
      markAsViewed: item => {
        markedAsViewed = item;
      },
      dismiss: () => undefined,
    };
    await TestBed.configureTestingModule({
      imports: [AvisoListComponent],
      providers: [{ provide: AvisoListViewModel, useValue: viewModel }],
    }).compileComponents();
  });

  it('marca el aviso como visto al pasar el ratón por encima', () => {
    const fixture = TestBed.createComponent(AvisoListComponent);

    fixture.detectChanges();
    fixture.nativeElement.querySelector('article').dispatchEvent(new MouseEvent('mouseenter'));

    expect(markedAsViewed).toBe(finalizacion);
    expect(fixture.nativeElement.textContent).toContain(T.aviso.item.title);
    expect(fixture.nativeElement.textContent).toContain('A-01');
  });
});