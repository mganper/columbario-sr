import { Component, inject, OnInit } from '@angular/core';
import { LayoutService } from '../../../../core/layout.service';
import { T } from '../../../../l10n/es';
import { ButtonComponent } from '../../../../shared/ui/button.component';
import { ConfigurationViewModel } from '../viewmodels/configuration.viewmodel';

@Component({
  selector: 'app-configuration',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="mx-auto max-w-4xl space-y-8 pb-8">
      <p class="text-gray-600 dark:text-gray-300">{{ t.configuration.description }}</p>

      @if (vm.loading()) {
        <p class="text-gray-500 dark:text-gray-400">{{ t.configuration.loading }}</p>
      } @else {
        <section class="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {{ t.configuration.noticePeriodTitle }}
          </h3>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ t.configuration.noticePeriodDescription }}
          </p>
          <div class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            @for (option of vm.noticePeriodOptions; track option.value) {
              <button
                type="button"
                [attr.aria-pressed]="vm.settings().noticePeriod === option.value"
                [class.border-cofrade-primary]="vm.settings().noticePeriod === option.value"
                class="configuration-option rounded-xl border border-gray-200 dark:border-slate-600 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 dark:bg-slate-700 hover:border-cofrade-primary"
                (click)="vm.setNoticePeriod(option.value)"
              >
                {{ option.label }}
              </button>
            }
          </div>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {{ t.configuration.themeTitle }}
          </h3>
          <div class="mt-4 flex flex-wrap gap-3">
            @for (option of vm.themeOptions; track option.value) {
              <button
                type="button"
                [attr.aria-pressed]="vm.settings().theme === option.value"
                [class.border-cofrade-primary]="vm.settings().theme === option.value"
                class="configuration-option rounded-xl border border-gray-200 dark:border-slate-600 px-5 py-3 text-sm text-gray-700 dark:text-gray-200 hover:border-cofrade-primary"
                (click)="vm.setTheme(option.value)"
              >
                {{ option.label }}
              </button>
            }
          </div>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {{ t.configuration.accentTitle }}
          </h3>
          <div class="mt-4 flex flex-wrap gap-3">
            @for (option of vm.accentOptions; track option.value) {
              <button
                type="button"
                [attr.aria-pressed]="vm.settings().accent === option.value"
                [class.border-cofrade-primary]="vm.settings().accent === option.value"
                class="configuration-option flex items-center gap-3 rounded-xl border border-gray-200 dark:border-slate-600 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:border-cofrade-primary"
                (click)="vm.setAccent(option.value)"
              >
                <span
                  class="h-5 w-5 rounded-full"
                  [class.bg-[#2e7d32]]="option.value === 'green'"
                  [class.bg-[#1d4ed8]]="option.value === 'blue'"
                  [class.bg-[#7f1d1d]]="option.value === 'burgundy'"
                ></span>
                {{ option.label }}
              </button>
            }
          </div>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100">
            {{ t.configuration.backup.title }}
          </h3>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ t.configuration.backup.description }}
          </p>
          <div class="mt-5 flex flex-wrap gap-3">
            <app-button
              variant="primary"
              size="md"
              [disabled]="vm.backupBusy()"
              (clicked)="vm.exportBackup()"
            >
              {{ t.configuration.backup.export }}
            </app-button>
            <app-button
              variant="ghost"
              size="md"
              [disabled]="vm.backupBusy()"
              (clicked)="vm.restoreBackup()"
            >
              {{ t.configuration.backup.restore }}
            </app-button>
          </div>
        </section>

        <div class="flex justify-end">
          <app-button
            variant="primary"
            size="md"
            [disabled]="vm.saving()"
            (clicked)="vm.save()"
          >
            {{ vm.saving() ? t.configuration.saving : t.actions.save }}
          </app-button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .configuration-option[aria-pressed='true'] {
        border-color: var(--color-cofrade-primary);
        background-color: color-mix(in srgb, var(--color-cofrade-primary) 12%, transparent);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-cofrade-primary) 28%, transparent);
      }
    `,
  ],
})
export class ConfigurationComponent implements OnInit {
  readonly t = T;
  readonly vm = inject(ConfigurationViewModel);
  private readonly layout = inject(LayoutService);

  constructor() {
    this.layout.configure({
      title: T.configuration.title,
      createLabel: null,
      onCreate: () => undefined,
    });
  }

  ngOnInit(): void {
    void this.vm.load();
  }
}