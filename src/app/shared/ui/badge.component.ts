import { Component, input } from '@angular/core';

export type BadgeVariant = 'default' | 'secondary' | 'primary' | 'danger';

@Component({
  selector: 'app-badge',
  standalone: true,
  template: `
    <span [class]="getBadgeClasses()"><ng-content></ng-content></span>
  `,
})
export class BadgeComponent {
  variant = input<BadgeVariant>('default');

  private readonly variantClasses: Record<BadgeVariant, string> = {
    default: 'bg-cofrade-primary/10 text-cofrade-primary',
    secondary: 'bg-cofrade-secondary/20 text-[#66BB6A]',
    primary: 'bg-cofrade-primary text-white',
    danger: 'bg-red-500/10 text-red-600',
  };

  getBadgeClasses(): string {
    const baseClasses =
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap';
    return `${baseClasses} ${this.variantClasses[this.variant()]}`;
  }
}