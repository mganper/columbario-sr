export enum ConfigurationErrorCode {
  InvalidNoticePeriod = 'INVALID_NOTICE_PERIOD',
  InvalidTheme = 'INVALID_THEME',
  InvalidAccent = 'INVALID_ACCENT',
  NotFound = 'NOT_FOUND',
}

export class ConfigurationError extends Error {
  constructor(readonly code: ConfigurationErrorCode) {
    super(code);
    this.name = 'ConfigurationError';
  }
}