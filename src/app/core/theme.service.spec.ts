import { TestBed } from '@angular/core/testing';
import type { ColumbarioApi } from '../../types';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let originalApi: ColumbarioApi | undefined;
  let titleBarThemeUpdates: boolean[];

  beforeEach(() => {
    originalApi = window.columbarioApi;
    titleBarThemeUpdates = [];
    window.columbarioApi = {
      onChanged: () => () => undefined,
      query: async () => [],
      execute: async () => ({ changes: 0, lastInsertRowid: 0 }),
      exportBackup: async () => 'cancelled',
      restoreBackup: async () => 'cancelled',
      setTitleBarTheme: isDark => titleBarThemeUpdates.push(isDark),
    };
    TestBed.configureTestingModule({ providers: [ThemeService] });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    if (originalApi) {
      window.columbarioApi = originalApi;
    } else {
      delete window.columbarioApi;
    }
    document.documentElement.classList.remove('dark');
  });

  it('updates the native title bar when dark mode is applied', () => {
    TestBed.inject(ThemeService).apply('dark', 'green');

    expect(document.documentElement.classList.contains('dark')).toBeTrue();
    expect(titleBarThemeUpdates).toEqual([true]);
  });

  it('updates the native title bar when light mode is applied', () => {
    TestBed.inject(ThemeService).apply('light', 'green');

    expect(document.documentElement.classList.contains('dark')).toBeFalse();
    expect(titleBarThemeUpdates).toEqual([false]);
  });
});