import { NichoError, NichoErrorCode } from './nicho.errors';

export interface NichoInput {
  code: string;
  firstName: string;
  lastName: string;
  deathDate: string;
  entryDate: string;
  cessionEndDate: string;
  contactName: string;
  contactPhone: string;
  notes: string;
}

export interface NichoSnapshot extends NichoInput {
  id: string;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isValidPhone(value: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(value)) {
    return false;
  }
  const digits = value.replace(/\D/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export class Nicho {
  private state: NichoSnapshot;

  private constructor(snapshot: NichoSnapshot) {
    this.state = snapshot;
  }

  static create(id: string, input: NichoInput): Nicho {
    return new Nicho({ id, ...Nicho.validate(input) });
  }

  static reconstitute(snapshot: NichoSnapshot): Nicho {
    return new Nicho(snapshot);
  }

  update(input: NichoInput): void {
    this.state = { id: this.state.id, ...Nicho.validate(input) };
  }

  toSnapshot(): NichoSnapshot {
    return { ...this.state };
  }

  get id(): string {
    return this.state.id;
  }

  get code(): string {
    return this.state.code;
  }

  get firstName(): string {
    return this.state.firstName;
  }

  get lastName(): string {
    return this.state.lastName;
  }

  get deathDate(): string {
    return this.state.deathDate;
  }

  get entryDate(): string {
    return this.state.entryDate;
  }

  get cessionEndDate(): string {
    return this.state.cessionEndDate;
  }

  get contactName(): string {
    return this.state.contactName;
  }

  get contactPhone(): string {
    return this.state.contactPhone;
  }

  get notes(): string {
    return this.state.notes;
  }

  private static validate(input: NichoInput): NichoInput {
    const value: NichoInput = {
      code: input.code.trim(),
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      deathDate: input.deathDate.trim(),
      entryDate: input.entryDate.trim(),
      cessionEndDate: input.cessionEndDate.trim(),
      contactName: input.contactName.trim(),
      contactPhone: input.contactPhone.trim(),
      notes: input.notes.trim(),
    };

    if (!value.code) {
      throw new NichoError(NichoErrorCode.InvalidCode);
    }
    if (!value.firstName) {
      throw new NichoError(NichoErrorCode.InvalidFirstName);
    }
    if (!value.lastName) {
      throw new NichoError(NichoErrorCode.InvalidLastName);
    }
    if (!isIsoDate(value.deathDate)) {
      throw new NichoError(NichoErrorCode.InvalidDeathDate);
    }
    if (!isIsoDate(value.entryDate)) {
      throw new NichoError(NichoErrorCode.InvalidEntryDate);
    }
    if (!isIsoDate(value.cessionEndDate)) {
      throw new NichoError(NichoErrorCode.InvalidCessionEndDate);
    }
    if (value.deathDate > value.entryDate || value.entryDate > value.cessionEndDate) {
      throw new NichoError(NichoErrorCode.InvalidDateRange);
    }
    if (!value.contactName) {
      throw new NichoError(NichoErrorCode.InvalidContactName);
    }
    if (!isValidPhone(value.contactPhone)) {
      throw new NichoError(NichoErrorCode.InvalidContactPhone);
    }

    return value;
  }
}
