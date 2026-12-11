import { inject, provideAppInitializer } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { NICHO_REPOSITORY } from './app/features/nicho/application/nicho.repository.token';
import { NichoDatabaseRepository } from './app/features/nicho/infrastructure/nicho-database.repository';
import { AVISO_PROVIDERS } from './app/features/aviso/aviso.providers';
import { GenerateFinalizacionesHandler } from './app/features/aviso/application/commands/generate-finalizaciones.handler';
import { CONFIGURATION_PROVIDERS } from './app/features/configuracion/configuracion.providers';
import { GetConfigurationHandler } from './app/features/configuracion/application/queries/get-configuration.handler';
import { ThemeService } from './app/core/theme.service';
import { NotificationService } from './app/shared/infrastructure/notification.service';
import { T } from './app/l10n/es';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    NichoDatabaseRepository,
    { provide: NICHO_REPOSITORY, useExisting: NichoDatabaseRepository },
    ...AVISO_PROVIDERS,
    ...CONFIGURATION_PROVIDERS,
    provideAppInitializer(() => {
      const generateFinalizaciones = inject(GenerateFinalizacionesHandler);
      const getConfiguration = inject(GetConfigurationHandler);
      const theme = inject(ThemeService);
      const notifications = inject(NotificationService);
      return getConfiguration
        .execute()
        .then(configuration => {
          const settings = configuration.toSnapshot();
          theme.apply(settings.theme, settings.accent);
          return generateFinalizaciones.execute(undefined, settings.noticePeriod);
        })
        .catch(() => notifications.error(T.aviso.errors.startup));
    }),
  ],
}).catch(() => {
  // Application bootstrap failed
});
