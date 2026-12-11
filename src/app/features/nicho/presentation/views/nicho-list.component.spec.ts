import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { T } from '../../../../l10n/es';
import { Nicho, type NichoInput } from '../../domain/nicho.entity';
import type { NichoRepository } from '../../domain/nicho.repository';
import { NICHO_REPOSITORY } from '../../application/nicho.repository.token';
import { NICHO_PROVIDERS } from '../../nicho.providers';
import { NichoFormComponent } from './nicho-form.component';
import { NichoListComponent } from './nicho-list.component';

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
    this.items.push(nicho);
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex(nicho => nicho.id === id);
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

describe('NichoListComponent', () => {
  let repository: FakeNichoRepository;

  beforeEach(async () => {
    repository = new FakeNichoRepository();
    await TestBed.configureTestingModule({
      imports: [NichoListComponent],
      providers: [
        ...NICHO_PROVIDERS,
        { provide: NICHO_REPOSITORY, useValue: repository },
        provideRouter([]),
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(NichoListComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra los nichos cargados', async () => {
    repository.items.push(Nicho.create('id-1', validInput()));
    const fixture = TestBed.createComponent(NichoListComponent);

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('A-12');
    expect(fixture.nativeElement.textContent).toContain('García López');
    const table = fixture.nativeElement.querySelector('table') as HTMLTableElement;
    expect(table.classList).toContain('text-gray-700');
    expect(table.classList).toContain('dark:text-gray-200');
  });

  it('abre el formulario para crear un nicho', () => {
    const fixture = TestBed.createComponent(NichoListComponent);

    fixture.detectChanges();
    fixture.componentInstance.vm.openCreate();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(T.nicho.form.createTitle);
  });

  it('guarda el nicho al enviar el formulario válido', async () => {
    const fixture = TestBed.createComponent(NichoListComponent);
    fixture.detectChanges();
    fixture.componentInstance.vm.openCreate();
    fixture.detectChanges();

    const formComponent = fixture.debugElement.query(By.directive(NichoFormComponent))
      .componentInstance as NichoFormComponent;
    formComponent.form.setValue(validInput());
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true })
    );
    await fixture.whenStable();
    fixture.detectChanges();

    expect(repository.items.some(nicho => nicho.code === 'A-12')).toBeTrue();
    expect(fixture.componentInstance.vm.isFormOpen()).toBeFalse();
  });
});
