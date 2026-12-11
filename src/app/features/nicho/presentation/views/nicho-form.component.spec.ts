import { ComponentFixture, TestBed } from '@angular/core/testing';
import { T } from '../../../../l10n/es';
import { NichoFormComponent } from './nicho-form.component';

describe('NichoFormComponent', () => {
  let fixture: ComponentFixture<NichoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [NichoFormComponent] }).compileComponents();
    fixture = TestBed.createComponent(NichoFormComponent);
    fixture.detectChanges();
  });

  it('muestra los errores de los campos obligatorios que bloquean el guardado', () => {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent as string;
    expect(content).toContain(T.nicho.errors.invalidDeathDate);
    expect(content).toContain(T.nicho.errors.invalidEntryDate);
    expect(content).toContain(T.nicho.errors.invalidCessionEndDate);
    expect(content).toContain(T.nicho.errors.invalidContactPhone);
  });
});