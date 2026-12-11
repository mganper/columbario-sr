export enum NichoErrorCode {
  InvalidCode = 'INVALID_CODE',
  InvalidFirstName = 'INVALID_FIRST_NAME',
  InvalidLastName = 'INVALID_LAST_NAME',
  InvalidDeathDate = 'INVALID_DEATH_DATE',
  InvalidEntryDate = 'INVALID_ENTRY_DATE',
  InvalidCessionEndDate = 'INVALID_CESSION_END_DATE',
  InvalidDateRange = 'INVALID_DATE_RANGE',
  InvalidContactName = 'INVALID_CONTACT_NAME',
  InvalidContactPhone = 'INVALID_CONTACT_PHONE',
  DuplicateCode = 'DUPLICATE_CODE',
  NotFound = 'NOT_FOUND',
}

export class NichoError extends Error {
  constructor(readonly code: NichoErrorCode) {
    super(code);
    this.name = 'NichoError';
  }
}
