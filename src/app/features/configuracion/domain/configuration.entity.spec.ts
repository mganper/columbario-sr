import { Configuration, DEFAULT_CONFIGURATION } from './configuration.entity';
import { ConfigurationError, ConfigurationErrorCode } from './configuration.errors';

describe('Configuration', () => {
  it('provides the expected defaults', () => {
    expect(Configuration.defaults().toSnapshot()).toEqual(DEFAULT_CONFIGURATION);
  });

  it('rejects unsupported persisted values', () => {
    expect(() => Configuration.create({ noticePeriod: '7-days', theme: 'system', accent: 'green' }))
      .toThrowError(ConfigurationError, ConfigurationErrorCode.InvalidNoticePeriod);
  });
});