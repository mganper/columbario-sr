import { computed, inject, Injectable, signal } from '@angular/core';
import { DatabaseFacade } from '../../../../core/database/database.facade';
import { T } from '../../../../l10n/es';
import { NotificationService } from '../../../../shared/infrastructure/notification.service';
import { DismissFinalizacionHandler } from '../../application/commands/dismiss-finalizacion.handler';
import { MarkFinalizacionViewedHandler } from '../../application/commands/mark-finalizacion-viewed.handler';
import { ListFinalizacionesHandler } from '../../application/queries/list-finalizaciones.handler';
import { Finalizacion } from '../../domain/finalizacion.entity';

@Injectable()
export class AvisoListViewModel {
  private readonly listHandler = inject(ListFinalizacionesHandler);
  private readonly markViewedHandler = inject(MarkFinalizacionViewedHandler);
  private readonly dismissHandler = inject(DismissFinalizacionHandler);
  private readonly database = inject(DatabaseFacade);
  private readonly notifications = inject(NotificationService);

  private readonly _finalizaciones = signal<readonly Finalizacion[]>([]);
  readonly finalizaciones = this._finalizaciones.asReadonly();
  readonly isLoading = signal(false);
  readonly unreadCount = computed(() => this._finalizaciones().filter(item => !item.viewed).length);

  private stopWatching: (() => void) | null = null;

  async load(): Promise<void> {
    this.isLoading.set(true);
    try {
      this._finalizaciones.set(await this.listHandler.execute());
    } catch {
      this.notifications.error(T.aviso.errors.load);
    } finally {
      this.isLoading.set(false);
    }
  }

  async markAsViewed(finalizacion: Finalizacion): Promise<void> {
    if (this._finalizaciones().find(item => item.id === finalizacion.id)?.viewed) {
      return;
    }

    this._finalizaciones.update(items =>
      items.map(item =>
        item.id === finalizacion.id
          ? Finalizacion.reconstitute({ ...item.toSnapshot(), viewed: true })
          : item
      )
    );

    try {
      await this.markViewedHandler.execute(finalizacion.id);
    } catch {
      this.notifications.error(T.aviso.errors.markViewed);
      await this.load();
    }
  }

  async dismiss(finalizacion: Finalizacion): Promise<void> {
    try {
      await this.dismissHandler.execute(finalizacion.id);
      this._finalizaciones.update(items => items.filter(item => item.id !== finalizacion.id));
    } catch {
      this.notifications.error(T.aviso.errors.dismiss);
    }
  }

  startWatchingChanges(): void {
    if (!this.database.isAvailable || this.stopWatching) {
      return;
    }
    this.stopWatching = this.database.onChanged(payload => {
      if (payload.entity === 'finalizacion') {
        void this.load();
      }
    });
  }

  stopWatchingChanges(): void {
    this.stopWatching?.();
    this.stopWatching = null;
  }
}