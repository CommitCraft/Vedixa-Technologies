"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.PropsWithChildren;

const Provider = NextThemesProvider as unknown as React.ComponentType<React.PropsWithChildren<Record<string, unknown>>>;

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <Provider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
      storageKey="vedixa-theme"
    >
      {children}
    </Provider>
  );
}