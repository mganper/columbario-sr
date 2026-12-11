import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notifications = signal<Notification[]>([]);
  readonly notifications = this._notifications.asReadonly();
  private nextId = 0;

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  remove(id: number): void {
    this._notifications.update(notifications =>
      notifications.filter(notification => notification.id !== id)
    );
  }

  private show(message: string, type: Notification['type']): void {
    const notification: Notification = { id: this.nextId++, message, type };
    this._notifications.update(notifications => [...notifications, notification]);

    window.setTimeout(() => {
      this.remove(notification.id);
    }, 3000);
  }
}