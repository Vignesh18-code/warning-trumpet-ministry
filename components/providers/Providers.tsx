"use client";

import { ThemeProvider, useTheme } from "next-themes";
import { Toaster } from "sonner";
import type { ReactNode } from "react";
import { LangProvider } from "./LangProvider";
import { SmoothScroll } from "./SmoothScroll";

function ThemedToaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Toaster
      position="bottom-center"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      toastOptions={{ className: "!rounded-full !font-sans !shadow-[0_8px_30px_rgba(0,0,0,0.12)]" }}
      offset={96}
    />
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <LangProvider>
        <SmoothScroll>{children}</SmoothScroll>
        <ThemedToaster />
      </LangProvider>
    </ThemeProvider>
  );
}
