import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      [class]="getButtonClasses()"
      (click)="handleClick($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  type = input<'button' | 'submit'>('button');
  disabled = input<boolean>(false);
  fullWidth = input<boolean>(false);

  clicked = output<Event>();

  handleClick(event: Event): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }

  getButtonClasses(): string {
    const baseClasses =
      'rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2';

    const sizeClasses = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-6 py-4 text-base',
    };

    const variantClasses = {
      primary:
        'bg-cofrade-primary text-white hover:bg-cofrade-primary/80 shadow-lg shadow-cofrade-primary/30 disabled:opacity-50 disabled:cursor-not-allowed',
      secondary:
        'bg-cofrade-secondary text-white hover:bg-cofrade-secondary/80 shadow-lg shadow-cofrade-secondary/30 disabled:opacity-50 disabled:cursor-not-allowed',
      danger:
        'bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed',
      ghost:
        'border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed',
    };

    const widthClass = this.fullWidth() ? 'w-full' : '';

    return `${baseClasses} ${sizeClasses[this.size()]} ${
      variantClasses[this.variant()]
    } ${widthClass}`;
  }
}