"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemes } from "next-themes";

type ThemeProviderProps = { children: ReactNode };

export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemes>
  );
}
