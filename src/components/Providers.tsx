"use client";

import { DataThemeProvider, IconProvider, LayoutProvider, ToastProvider } from "@once-ui-system/core/contexts";
import { dataStyle } from "@/resources/once-ui.config";
import { iconLibrary } from "@/resources/icons";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LayoutProvider>
      <DataThemeProvider {...dataStyle}>
        <IconProvider icons={iconLibrary}>
          <ToastProvider>{children}</ToastProvider>
        </IconProvider>
      </DataThemeProvider>
    </LayoutProvider>
  );
}
