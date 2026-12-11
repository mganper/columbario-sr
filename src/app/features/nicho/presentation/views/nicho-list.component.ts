import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { LayoutService } from '../../../../core/layout.service';
import { T } from '../../../../l10n/es';
import { IconButtonComponent } from '../../../../shared/ui/icon-button.component';
import {
  GenericTableComponent,
  type TableColumn,
} from '../../../../shared/ui/generic-table.component';
import type { Nicho } from '../../domain/nicho.entity';
import { NichoListViewModel } from '../viewmodels/nicho-list.viewmodel';
import { NichoFormComponent } from './nicho-form.component';

@Component({
  selector: 'app-nicho-list',
  standalone: true,
  imports: [GenericTableComponent, IconButtonComponent, NichoFormComponent],
  template: `
    <div class="w-full">
      @if (vm.isLoading()) {
        <p class="text-gray-500 dark:text-gray-400">{{ t.nicho.list.loading }}</p>
      } @else if (vm.nichos().length === 0) {
        <p class="text-gray-500 dark:text-gray-400">{{ t.nicho.list.empty }}</p>
      } @else {
        <app-generic-table
          [items]="vm.nichos()"
          [columns]="columns"
          [rowTemplate]="rowTemplate"
          [trackByFn]="trackByNicho"
        >
          <ng-template #rowTemplate let-nicho>
            <td class="px-4 py-3 font-medium whitespace-nowrap">{{ nicho.code }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.firstName }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.lastName }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.deathDate }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.entryDate }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.cessionEndDate }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.contactName }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.contactPhone }}</td>
            <td class="px-4 py-3 whitespace-nowrap">{{ nicho.notes }}</td>
            <td class="px-4 py-3">
              <div class="flex gap-1">
                <app-icon-button
                  variant="primary"
                  [title]="t.actions.edit"
                  (clicked)="vm.openEdit(nicho)"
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </app-icon-button>
                <app-icon-button
                  variant="danger"
                  [title]="t.actions.delete"
                  (clicked)="vm.remove(nicho)"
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
              </div>
            </td>
          </ng-template>
        </app-generic-table>
      }

      @if (vm.isFormOpen()) {
        <app-nicho-form
          [nicho]="vm.editingNicho()"
          [saving]="vm.isSaving()"
          [title]="vm.formTitle()"
          (submitted)="vm.save($event)"
          (cancelled)="vm.closeForm()"
        />
      }
    </div>
  `,
})
export class NichoListComponent implements OnInit, OnDestroy {
  readonly vm = inject(NichoListViewModel);
  readonly t = T;

  private readonly layout = inject(LayoutService);

  readonly columns: readonly TableColumn[] = [
    { label: T.nicho.fields.code },
    { label: T.nicho.fields.firstName },
    { label: T.nicho.fields.lastName },
    { label: T.nicho.fields.deathDate },
    { label: T.nicho.fields.entryDate },
    { label: T.nicho.fields.cessionEndDate },
    { label: T.nicho.fields.contactName },
    { label: T.nicho.fields.contactPhone },
    { label: T.nicho.fields.notes },
    { label: T.nicho.list.actions },
  ];

  readonly trackByNicho = (_index: number, nicho: Nicho): string => nicho.id;

  constructor() {
    this.layout.configure({
      title: T.nicho.list.title,
      createLabel: T.nicho.list.new,
      onCreate: () => this.vm.openCreate(),
    });
  }

  ngOnInit(): void {
    this.vm.startWatchingChanges();
    void this.vm.load();
  }

  ngOnDestroy(): void {
    this.vm.stopWatchingChanges();
  }
}
