"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { L } from "@/content/site";

type Lang = "en" | "ta";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void; t: (v: L) => string };

const LangContext = createContext<Ctx | null>(null);
export const LANG_KEY = "lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // The inline script in layout.tsx already applied the saved language before paint
  useEffect(() => {
    if (document.documentElement.dataset.lang === "ta") setLangState("ta");
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    const html = document.documentElement;
    html.dataset.lang = l;
    html.lang = l === "ta" ? "ta" : "en";
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }, []);

  const toggle = useCallback(() => setLang(lang === "en" ? "ta" : "en"), [lang, setLang]);
  const t = useCallback((v: L) => v[lang], [lang]);

  return <LangContext.Provider value={{ lang, setLang, toggle, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
