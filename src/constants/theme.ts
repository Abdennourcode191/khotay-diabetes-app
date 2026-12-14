/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */


import { Platform } from 'react-native';

export const DesignTokens = {
  background: '#f4f9fb',
  surface: '#ffffff',
  surfaceSoft: '#e3eeff',
  mint: '#e6f4f4',
  accentWarm: '#ffd786',
  textPrimary: '#173a63',
  textSecondary: '#4d657c',
  border: '#d5e3ed',
  action: '#2563eb',
  actionLink: '#1d54cb',
  outline: '#748ca2',
  disabled: '#eaf0f5',
  danger: '#a33f3f',
} as const;

export const CardShadow = {
  shadowColor: '#173a63',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.075,
  shadowRadius: 26,
  elevation: 6,
} as const;

export const FloatingShadow = {
  shadowColor: '#173a63',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.15,
  shadowRadius: 34,
  elevation: 10,
} as const;

export const Gradients = {
  pageWash: ['#e6f4f4', '#f4f9fb'] as const,
  hero: ['#e3eeff', '#e6f4f4'] as const,
} as const;

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
