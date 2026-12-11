import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationService } from '../infrastructure/confirmation.service';
import { ButtonComponent } from './button.component';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    @if (confirmationService.isVisible()) {
      <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
        <div
          class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in-up border border-gray-100 dark:border-slate-700"
        >
          <h3 class="font-bold text-xl text-cofrade-primary dark:text-cofrade-secondary mb-3">
            {{ confirmationService.data()?.title }}
          </h3>
          <p class="text-sm text-gray-600 dark:text-gray-300 mb-8">
            {{ confirmationService.data()?.message }}
          </p>
          <div class="flex gap-4 justify-end">
            <app-button variant="ghost" size="md" (clicked)="confirmationService.onCancel()">
              {{ confirmationService.data()?.cancelText }}
            </app-button>
            <app-button variant="danger" size="md" (clicked)="confirmationService.onConfirm()">
              {{ confirmationService.data()?.confirmText }}
            </app-button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmationModalComponent {
  confirmationService = inject(ConfirmationService);
}