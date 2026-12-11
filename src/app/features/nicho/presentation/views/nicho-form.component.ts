import { Component, effect, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { T } from '../../../../l10n/es';
import { ButtonComponent } from '../../../../shared/ui/button.component';
import { FormFieldComponent } from '../../../../shared/ui/form-field.component';
import type { Nicho, NichoInput } from '../../domain/nicho.entity';

const EMPTY_FORM: NichoInput = {
  code: '',
  firstName: '',
  lastName: '',
  deathDate: '',
  entryDate: '',
  cessionEndDate: '',
  contactName: '',
  contactPhone: '',
  notes: '',
};

@Component({
  selector: 'app-nicho-form',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonComponent, FormFieldComponent],
  template: `
    <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
      <div
        class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8 animate-fade-in-up border border-gray-100 dark:border-slate-700"
      >
        <h3 class="font-bold text-xl text-cofrade-primary dark:text-cofrade-secondary mb-6">
          {{ title() }}
        </h3>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            <app-form-field [label]="t.nicho.fields.code" fieldId="code">
              <input
                id="code"
                formControlName="code"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.code.invalid && form.controls.code.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidCode }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.firstName" fieldId="firstName">
              <input
                id="firstName"
                formControlName="firstName"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.firstName.invalid && form.controls.firstName.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidFirstName }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.lastName" fieldId="lastName">
              <input
                id="lastName"
                formControlName="lastName"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.lastName.invalid && form.controls.lastName.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidLastName }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.contactName" fieldId="contactName">
              <input
                id="contactName"
                formControlName="contactName"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.contactName.invalid && form.controls.contactName.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidContactName }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.deathDate" fieldId="deathDate">
              <input
                id="deathDate"
                type="date"
                formControlName="deathDate"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.deathDate.invalid && form.controls.deathDate.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidDeathDate }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.entryDate" fieldId="entryDate">
              <input
                id="entryDate"
                type="date"
                formControlName="entryDate"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.entryDate.invalid && form.controls.entryDate.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidEntryDate }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.cessionEndDate" fieldId="cessionEndDate">
              <input
                id="cessionEndDate"
                type="date"
                formControlName="cessionEndDate"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.cessionEndDate.invalid && form.controls.cessionEndDate.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidCessionEndDate }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.contactPhone" fieldId="contactPhone">
              <input
                id="contactPhone"
                type="tel"
                formControlName="contactPhone"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              />
              @if (form.controls.contactPhone.invalid && form.controls.contactPhone.touched) {
                <p class="text-red-500 text-xs mt-1">{{ t.nicho.errors.invalidContactPhone }}</p>
              }
            </app-form-field>

            <app-form-field [label]="t.nicho.fields.notes" fieldId="notes" class="md:col-span-2">
              <textarea
                id="notes"
                rows="3"
                formControlName="notes"
                class="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-cofrade-secondary"
              ></textarea>
            </app-form-field>
          </div>

          <div class="flex gap-4 justify-end mt-2">
            <app-button variant="ghost" size="md" (clicked)="cancelled.emit()">
              {{ t.actions.cancel }}
            </app-button>
            <app-button type="submit" variant="primary" size="md" [disabled]="saving()">
              {{ t.actions.save }}
            </app-button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class NichoFormComponent {
  readonly t = T;

  readonly nicho = input<Nicho | null>(null);
  readonly saving = input(false);
  readonly title = input<string>(T.nicho.form.createTitle);

  readonly submitted = output<NichoInput>();
  readonly cancelled = output<void>();

  readonly form = new FormGroup({
    code: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    deathDate: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    entryDate: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    cessionEndDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    contactName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    contactPhone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    notes: new FormControl('', { nonNullable: true }),
  });

  constructor() {
    effect(() => {
      const nicho = this.nicho();
      this.form.reset(nicho ? nicho.toSnapshot() : EMPTY_FORM);
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.getRawValue());
  }
}
