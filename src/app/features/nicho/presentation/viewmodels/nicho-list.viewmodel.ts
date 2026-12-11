import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { DatabaseFacade } from '../../../../core/database/database.facade';
import { T } from '../../../../l10n/es';
import { ConfirmationService } from '../../../../shared/infrastructure/confirmation.service';
import { NotificationService } from '../../../../shared/infrastructure/notification.service';
import { CreateNichoHandler } from '../../application/commands/create-nicho.handler';
import { DeleteNichoHandler } from '../../application/commands/delete-nicho.handler';
import { UpdateNichoHandler } from '../../application/commands/update-nicho.handler';
import { ListNichosHandler } from '../../application/queries/list-nichos.handler';
import type { Nicho, NichoInput } from '../../domain/nicho.entity';
import { nichoErrorMessage } from '../nicho-error-message';

@Injectable()
export class NichoListViewModel {
  private readonly listHandler = inject(ListNichosHandler);
  private readonly createHandler = inject(CreateNichoHandler);
  private readonly updateHandler = inject(UpdateNichoHandler);
  private readonly deleteHandler = inject(DeleteNichoHandler);
  private readonly database = inject(DatabaseFacade);
  private readonly notifications = inject(NotificationService);
  private readonly confirmation = inject(ConfirmationService);

  private readonly _nichos = signal<readonly Nicho[]>([]);
  readonly nichos = this._nichos.asReadonly();

  readonly isLoading = signal(false);
  readonly isSaving = signal(false);
  readonly isFormOpen = signal(false);
  readonly editingNicho = signal<Nicho | null>(null);
  readonly formTitle = computed(() =>
    this.editingNicho() ? T.nicho.form.editTitle : T.nicho.form.createTitle
  );

  private stopWatching: (() => void) | null = null;

  async load(): Promise<void> {
    this.isLoading.set(true);
    try {
      this._nichos.set(await this.listHandler.execute());
    } catch {
      this.notifications.error(T.nicho.errors.load);
    } finally {
      this.isLoading.set(false);
    }
  }

  openCreate(): void {
    this.editingNicho.set(null);
    this.isFormOpen.set(true);
  }

  openEdit(nicho: Nicho): void {
    this.editingNicho.set(nicho);
    this.isFormOpen.set(true);
  }

  closeForm(): void {
    this.isFormOpen.set(false);
    this.editingNicho.set(null);
  }

  async save(input: NichoInput): Promise<void> {
    this.isSaving.set(true);
    try {
      const editing = this.editingNicho();
      if (editing) {
        await this.updateHandler.execute(editing.id, input);
        this.notifications.success(T.nicho.messages.updated);
      } else {
        await this.createHandler.execute(input);
        this.notifications.success(T.nicho.messages.created);
      }
      this.closeForm();
      await this.load();
    } catch (error) {
      this.notifications.error(nichoErrorMessage(error, T.nicho.errors.save));
    } finally {
      this.isSaving.set(false);
    }
  }

  async remove(nicho: Nicho): Promise<void> {
    const confirmed = await firstValueFrom(
      this.confirmation.confirm({
        title: T.nicho.delete.title,
        message: T.nicho.delete.message,
      })
    );
    if (!confirmed) {
      return;
    }

    try {
      await this.deleteHandler.execute(nicho.id);
      this.notifications.success(T.nicho.messages.deleted);
      await this.load();
    } catch (error) {
      this.notifications.error(nichoErrorMessage(error, T.nicho.errors.delete));
    }
  }

  startWatchingChanges(): void {
    if (!this.database.isAvailable || this.stopWatching) {
      return;
    }
    this.stopWatching = this.database.onChanged(payload => {
      if (payload.entity === 'nicho') {
        void this.load();
      }
    });
  }

  stopWatchingChanges(): void {
    this.stopWatching?.();
    this.stopWatching = null;
  }
}
