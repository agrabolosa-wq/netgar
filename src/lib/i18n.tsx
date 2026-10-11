import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "ca" | "es";
type Copy = { ca: string; es: string };

const LanguageContext = createContext<{ lang: Language; setLang: (lang: Language) => void }>({ lang: "ca", setLang: () => undefined });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("ca");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    const saved = sessionStorage.getItem("netgar-language");
    if (saved === "ca" || saved === "es") setLangState(saved);
  }, []);
  const setLang = (value: Language) => { setLangState(value); sessionStorage.setItem("netgar-language", value); };
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { return useContext(LanguageContext); }
export function t(copy: Copy, lang: Language) { return copy[lang]; }