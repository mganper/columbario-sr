import { TestBed } from '@angular/core/testing';
import { Configuration, type ConfigurationValues } from '../domain/configuration.entity';
import type { ConfigurationRepository } from '../domain/configuration.repository';
import { CONFIGURATION_REPOSITORY } from './configuration.repository.token';
import { SaveConfigurationHandler } from './commands/save-configuration.handler';
import { GetConfigurationHandler } from './queries/get-configuration.handler';

class FakeConfigurationRepository implements ConfigurationRepository {
  configuration = Configuration.defaults();

  async find(): Promise<Configuration> {
    return this.configuration;
  }

  async save(configuration: Configuration): Promise<void> {
    this.configuration = configuration;
  }
}

describe('Configuration handlers', () => {
  let repository: FakeConfigurationRepository;

  beforeEach(() => {
    repository = new FakeConfigurationRepository();
    TestBed.configureTestingModule({
      providers: [
        GetConfigurationHandler,
        SaveConfigurationHandler,
        { provide: CONFIGURATION_REPOSITORY, useValue: repository },
      ],
    });
  });

  it('persists and returns the selected configuration', async () => {
    const values: ConfigurationValues = {
      noticePeriod: '3-months',
      theme: 'dark',
      accent: 'blue',
    };

    await TestBed.inject(SaveConfigurationHandler).execute(values);

    expect((await TestBed.inject(GetConfigurationHandler).execute()).toSnapshot()).toEqual(values);
  });
});