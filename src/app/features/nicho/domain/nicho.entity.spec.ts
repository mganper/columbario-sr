import { Nicho, type NichoInput } from './nicho.entity';
import { NichoError, NichoErrorCode } from './nicho.errors';

function validInput(): NichoInput {
  return {
    code: ' A-12 ',
    firstName: ' María ',
    lastName: ' García López ',
    deathDate: '2020-05-10',
    entryDate: '2020-05-12',
    cessionEndDate: '2040-05-12',
    contactName: ' Juan García ',
    contactPhone: ' 612 345 678 ',
    notes: ' Sin incidencias ',
  };
}

function expectErrorCode(action: () => void, code: NichoErrorCode): void {
  try {
    action();
    fail(`Se esperaba el error ${code}`);
  } catch (error) {
    expect(error).toBeInstanceOf(NichoError);
    expect((error as NichoError).code).toBe(code);
  }
}

describe('Nicho', () => {
  it('crea un nicho normalizando los espacios', () => {
    const nicho = Nicho.create('id-1', validInput());

    expect(nicho.id).toBe('id-1');
    expect(nicho.code).toBe('A-12');
    expect(nicho.firstName).toBe('María');
    expect(nicho.lastName).toBe('García López');
    expect(nicho.contactPhone).toBe('612 345 678');
    expect(nicho.notes).toBe('Sin incidencias');
  });

  it('rechaza un código vacío', () => {
    expectErrorCode(
      () => Nicho.create('id-1', { ...validInput(), code: '   ' }),
      NichoErrorCode.InvalidCode
    );
  });

  it('rechaza fechas que no siguen el orden defunción, entrada y fin de cesión', () => {
    expectErrorCode(
      () =>
        Nicho.create('id-1', {
          ...validInput(),
          entryDate: '2020-05-09',
        }),
      NichoErrorCode.InvalidDateRange
    );
  });

  it('rechaza una fecha de fin de cesión con formato incorrecto', () => {
    expectErrorCode(
      () =>
        Nicho.create('id-1', {
          ...validInput(),
          cessionEndDate: '12/05/2040',
        }),
      NichoErrorCode.InvalidCessionEndDate
    );
  });

  it('rechaza un teléfono de contacto inválido', () => {
    expectErrorCode(
      () =>
        Nicho.create('id-1', {
          ...validInput(),
          contactPhone: '123',
        }),
      NichoErrorCode.InvalidContactPhone
    );
  });

  it('actualiza los datos conservando el identificador', () => {
    const nicho = Nicho.create('id-1', validInput());

    nicho.update({ ...validInput(), code: 'B-03', firstName: 'Ana' });

    expect(nicho.id).toBe('id-1');
    expect(nicho.code).toBe('B-03');
    expect(nicho.firstName).toBe('Ana');
  });
});
