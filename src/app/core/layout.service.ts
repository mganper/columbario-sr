import { Injectable, signal, type TemplateRef } from '@angular/core';

export interface LayoutConfig {
  title: string;
  createLabel: string | null;
  createDisabled?: boolean;
  onCreate: () => void;
  actions?: TemplateRef<void> | null;
}

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly _title = signal('');
  readonly title = this._title.asReadonly();

  private readonly _createLabel = signal<string | null>(null);
  readonly createLabel = this._createLabel.asReadonly();

  private readonly _createDisabled = signal(false);
  readonly createDisabled = this._createDisabled.asReadonly();

  private readonly _actionsTemplate = signal<TemplateRef<void> | null>(null);
  readonly actionsTemplate = this._actionsTemplate.asReadonly();

  private onCreateAction: () => void = () => undefined;

  configure(config: LayoutConfig): void {
    this._title.set(config.title);
    this._createLabel.set(config.createLabel);
    this._createDisabled.set(config.createDisabled ?? false);
    this._actionsTemplate.set(config.actions ?? null);
    this.onCreateAction = config.onCreate;
  }

  setCreateDisabled(disabled: boolean): void {
    this._createDisabled.set(disabled);
  }

  runCreate(): void {
    this.onCreateAction();
  }
}