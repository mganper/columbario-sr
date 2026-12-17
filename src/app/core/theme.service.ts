import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

type ThemeMode = 'system' | 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly systemTheme = this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)');
  private currentTheme: ThemeMode = 'system';

  constructor() {
    this.systemTheme?.addEventListener('change', this.onSystemThemeChange);
  }

  apply(theme: ThemeMode, accent: string): void {
    this.currentTheme = theme;
    this.document.documentElement.dataset['accent'] = accent;
    this.applyDarkMode();
  }

  private readonly onSystemThemeChange = (): void => {
    if (this.currentTheme === 'system') {
      this.applyDarkMode();
    }
  };

  private applyDarkMode(): void {
    const isDark =
      this.currentTheme === 'dark' ||
      (this.currentTheme === 'system' && (this.systemTheme?.matches ?? false));
    this.document.documentElement.classList.toggle('dark', isDark);
    this.document.defaultView?.columbarioApi?.setTitleBarTheme(isDark);
  }
}