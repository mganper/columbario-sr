import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../infrastructure/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed bottom-6 right-6 z-[200] flex flex-col-reverse gap-3">
      @for (notification of notificationService.notifications(); track notification.id) {
        <div
          [class]="getNotificationClasses(notification.type)"
          class="min-w-[300px] max-w-md px-5 py-4 rounded-2xl shadow-xl border flex items-start gap-3 animate-fade-in-down"
        >
          <ng-container [ngSwitch]="notification.type">
            <svg
              *ngSwitchCase="'success'"
              class="w-5 h-5 shrink-0 text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            <svg
              *ngSwitchCase="'error'"
              class="w-5 h-5 shrink-0 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <svg
              *ngSwitchDefault
              class="w-5 h-5 shrink-0 text-sky-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </ng-container>
          <p class="text-sm text-gray-700 dark:text-gray-200 font-medium flex-1">
            {{ notification.message }}
          </p>
          <button
            (click)="notificationService.remove(notification.id)"
            class="text-gray-400 hover:text-gray-600 text-lg leading-none"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastComponent {
  notificationService = inject(NotificationService);

  getNotificationClasses(type: string): string {
    const base = 'bg-white dark:bg-slate-800 ';
    if (type === 'success') {
      return base + 'border-emerald-100 dark:border-slate-700';
    }
    if (type === 'error') {
      return base + 'border-red-100 dark:border-slate-700';
    }
    return base + 'border-sky-100 dark:border-slate-700';
  }
}