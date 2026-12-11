import { Component, inject } from '@angular/core';
import { LayoutService } from '../../core/layout.service';
import { T } from '../../l10n/es';

@Component({
  selector: 'app-welcome-page',
  standalone: true,
  template: `
    <div class="flex h-full items-center justify-center">
      <div class="max-w-lg text-center">
        <h1 class="text-2xl font-normal text-gray-700 dark:text-gray-100">
          {{ t.appTitle }}
        </h1>
        <p class="mt-3 text-gray-500 dark:text-gray-400">
          {{ t.empty.projectReadyDescription }}
        </p>
      </div>
    </div>
  `,
})
export class WelcomePageComponent {
  readonly t = T;

  private readonly layout = inject(LayoutService);

  constructor() {
    this.layout.configure({
      title: T.appTitle,
      createLabel: null,
      onCreate: () => undefined,
    });
  }
}
