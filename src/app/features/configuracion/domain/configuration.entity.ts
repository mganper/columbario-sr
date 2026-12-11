import { ConfigurationError, ConfigurationErrorCode } from './configuration.errors';

export const NOTICE_PERIODS = ['15-days', '1-month', '2-months', '3-months'] as const;
export const THEME_MODES = ['system', 'light', 'dark'] as const;
export const ACCENT_COLORS = ['green', 'blue', 'burgundy'] as const;

export type NoticePeriod = (typeof NOTICE_PERIODS)[number];
export type ThemeMode = (typeof THEME_MODES)[number];
export type AccentColor = (typeof ACCENT_COLORS)[number];

export interface ConfigurationValues {
  noticePeriod: NoticePeriod;
  theme: ThemeMode;
  accent: AccentColor;
}

export const DEFAULT_CONFIGURATION: ConfigurationValues = {
  noticePeriod: '1-month',
  theme: 'system',
  accent: 'green',
};

function isNoticePeriod(value: string): value is NoticePeriod {
  return NOTICE_PERIODS.some(period => period === value);
}

function isThemeMode(value: string): value is ThemeMode {
  return THEME_MODES.some(theme => theme === value);
}

function isAccentColor(value: string): value is AccentColor {
  return ACCENT_COLORS.some(accent => accent === value);
}

export class Configuration {
  private constructor(private readonly state: ConfigurationValues) {}

  static create(values: { noticePeriod: string; theme: string; accent: string }): Configuration {
    if (!isNoticePeriod(values.noticePeriod)) {
      throw new ConfigurationError(ConfigurationErrorCode.InvalidNoticePeriod);
    }
    if (!isThemeMode(values.theme)) {
      throw new ConfigurationError(ConfigurationErrorCode.InvalidTheme);
    }
    if (!isAccentColor(values.accent)) {
      throw new ConfigurationError(ConfigurationErrorCode.InvalidAccent);
    }

    return new Configuration({
      noticePeriod: values.noticePeriod,
      theme: values.theme,
      accent: values.accent,
    });
  }

  static defaults(): Configuration {
    return Configuration.create(DEFAULT_CONFIGURATION);
  }

  toSnapshot(): ConfigurationValues {
    return { ...this.state };
  }
}