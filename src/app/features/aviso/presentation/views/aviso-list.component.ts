import { Component, inject } from '@angular/core';
import { LayoutService } from '../../../../core/layout.service';
import { T } from '../../../../l10n/es';
import { IconButtonComponent } from '../../../../shared/ui/icon-button.component';
import { AvisoListViewModel } from '../viewmodels/aviso-list.viewmodel';

@Component({
  selector: 'app-aviso-list',
  standalone: true,
  imports: [IconButtonComponent],
  template: `
    <div class="w-full">
      @if (vm.isLoading()) {
        <p class="text-gray-500 dark:text-gray-400">{{ t.aviso.list.loading }}</p>
      } @else if (vm.finalizaciones().length === 0) {
        <p class="text-gray-500 dark:text-gray-400">{{ t.aviso.list.empty }}</p>
      } @else {
        <div class="space-y-3">
          @for (finalizacion of vm.finalizaciones(); track finalizacion.id) {
            <article
              (mouseenter)="vm.markAsViewed(finalizacion)"
              [class.border-l-4]="!finalizacion.viewed"
              [class.border-cofrade-secondary]="!finalizacion.viewed"
              class="flex items-center justify-between gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
            >
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="font-semibold text-gray-800 dark:text-gray-100">
                    {{ t.aviso.item.title }} — {{ finalizacion.nichoCode }}
                  </h3>
                  @if (!finalizacion.viewed) {
                    <span
                      class="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    >
                      {{ t.aviso.item.unread }}
                    </span>
                  }
                </div>
                <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  {{ t.aviso.item.deceased }}: {{ finalizacion.deceasedName }}
                </p>
                <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
                  {{ t.aviso.item.expiration }}: {{ formatDate(finalizacion.cessionEndDate) }}
                </p>
              </div>
              <app-icon-button
                variant="danger"
                [title]="t.actions.delete"
                (clicked)="vm.dismiss(finalizacion)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m-7 0V4a1 1 0 011-1h4a1 1 0 011 1v3"
                  />
                </svg>
              </app-icon-button>
            </article>
          }
        </div>
      }
    </div>
  `,
})
export class AvisoListComponent {
  readonly vm = inject(AvisoListViewModel);
  readonly t = T;

  private readonly layout = inject(LayoutService);

  formatDate(date: string): string {
    const [year, month, day] = date.split('-').map(Number);
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, day)));
  }

  constructor() {
    this.layout.configure({ title: T.aviso.list.title, createLabel: null, onCreate: () => undefined });
  }
}