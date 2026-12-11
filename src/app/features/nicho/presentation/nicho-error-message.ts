import { T } from '../../../l10n/es';
import { NichoError, NichoErrorCode } from '../domain/nicho.errors';

export function nichoErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof NichoError)) {
    return fallback;
  }

  switch (error.code) {
    case NichoErrorCode.InvalidCode:
      return T.nicho.errors.invalidCode;
    case NichoErrorCode.InvalidFirstName:
      return T.nicho.errors.invalidFirstName;
    case NichoErrorCode.InvalidLastName:
      return T.nicho.errors.invalidLastName;
    case NichoErrorCode.InvalidDeathDate:
      return T.nicho.errors.invalidDeathDate;
    case NichoErrorCode.InvalidEntryDate:
      return T.nicho.errors.invalidEntryDate;
    case NichoErrorCode.InvalidCessionEndDate:
      return T.nicho.errors.invalidCessionEndDate;
    case NichoErrorCode.InvalidDateRange:
      return T.nicho.errors.invalidDateRange;
    case NichoErrorCode.InvalidContactName:
      return T.nicho.errors.invalidContactName;
    case NichoErrorCode.InvalidContactPhone:
      return T.nicho.errors.invalidContactPhone;
    case NichoErrorCode.DuplicateCode:
      return T.nicho.errors.duplicateCode;
    case NichoErrorCode.NotFound:
      return T.nicho.errors.notFound;
  }
  return fallback;
}
