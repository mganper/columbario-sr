import { CommonModule } from '@angular/common';
import { Component, TemplateRef, input } from '@angular/core';

export interface TableColumn {
  label: string;
  className?: string;
}

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <table [class]="tableClass()">
      <thead [class]="theadClass()">
        <tr>
          @for (column of columns(); track column.label) {
            <th [class]="column.className || headerCellClass()">{{ column.label }}</th>
          }
        </tr>
      </thead>

      <tbody [class]="tbodyClass()">
        @for (item of items(); track trackByFn()($index, item)) {
          <tr [class]="rowClass()">
            <ng-container
              [ngTemplateOutlet]="rowTemplate()"
              [ngTemplateOutletContext]="{ $implicit: item }"
            />
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class GenericTableComponent<T> {
  items = input.required<readonly T[]>();
  columns = input.required<readonly TableColumn[]>();
  rowTemplate = input.required<TemplateRef<{ $implicit: T }>>();

  tableClass = input('w-full text-sm text-left text-gray-700 dark:text-gray-200 border-collapse');
  theadClass = input(
    'text-xs text-gray-500 uppercase border-b border-gray-100 dark:border-slate-700'
  );
  tbodyClass = input('divide-y divide-gray-50 dark:divide-slate-700');
  rowClass = input('hover:bg-[#F3F6FC] dark:hover:bg-slate-700/50 transition');
  headerCellClass = input('px-4 py-3 font-medium');
  trackByFn = input<(index: number, item: T) => unknown>((_, item) => item);
}