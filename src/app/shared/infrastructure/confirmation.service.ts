import { Injectable, signal } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { T } from '../../l10n/es';

export interface ConfirmationData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Injectable({ providedIn: 'root' })
export class ConfirmationService {
  private readonly _isVisible = signal(false);
  readonly isVisible = this._isVisible.asReadonly();

  private readonly _data = signal<ConfirmationData | null>(null);
  readonly data = this._data.asReadonly();

  private responseSubject: Subject<boolean> | null = null;

  confirm(data: ConfirmationData): Observable<boolean> {
    this._data.set({
      ...data,
      confirmText: data.confirmText ?? T.actions.confirm,
      cancelText: data.cancelText ?? T.actions.cancel,
    });
    this._isVisible.set(true);

    this.responseSubject = new Subject<boolean>();
    return this.responseSubject.asObservable();
  }

  onConfirm(): void {
    this._isVisible.set(false);
    this.responseSubject?.next(true);
    this.responseSubject?.complete();
    this._data.set(null);
  }

  onCancel(): void {
    this._isVisible.set(false);
    this.responseSubject?.next(false);
    this.responseSubject?.complete();
    this._data.set(null);
  }
}