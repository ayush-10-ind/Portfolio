export const themeConfig = {
  defaultTheme: "dark" as const,
  storageKey: "viktrylabs-theme",
  enableColorScheme: true,
};

export type ThemeConfig = typeof themeConfig;
