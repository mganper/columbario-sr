import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type IconButtonVariant = 'default' | 'danger' | 'warning' | 'primary';
export type IconButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-icon-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type()"
      [disabled]="disabled()"
      [class]="getButtonClasses()"
      [title]="title()"
      (click)="handleClick($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
})
export class IconButtonComponent {
  variant = input<IconButtonVariant>('default');
  size = input<IconButtonSize>('md');
  type = input<'button' | 'submit'>('button');
  disabled = input<boolean>(false);
  title = input<string>('');

  clicked = output<Event>();

  handleClick(event: Event): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }

  getButtonClasses(): string {
    const baseClasses =
      'rounded-lg transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed';

    const sizeClasses = {
      sm: 'p-1.5 w-6 h-6',
      md: 'p-2 w-8 h-8',
      lg: 'p-2 w-10 h-10',
    };

    const variantClasses = {
      default: 'text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-slate-600',
      danger: 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20',
      warning: 'text-gray-400 hover:text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20',
      primary: 'text-gray-400 hover:text-cofrade-primary hover:bg-cofrade-primary/10',
    };

    return `${baseClasses} ${sizeClasses[this.size()]} ${variantClasses[this.variant()]}`;
  }
}