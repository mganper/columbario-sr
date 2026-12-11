import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-6">
      @if (label()) {
        <label
          [attr.for]="fieldId()"
          class="block font-bold text-gray-700 dark:text-gray-200 mb-2 uppercase text-xs tracking-wider"
        >
          {{ label() }}
        </label>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class FormFieldComponent {
  label = input<string>('');
  fieldId = input<string>('');
}