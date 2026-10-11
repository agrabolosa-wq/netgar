import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

type Bilingual = Record<Language, string>;

const heroTitle: Bilingual = {
  ca: "Actualitat i coneixement del sector.",
  es: "Actualidad y conocimiento del sector.",
};

const heroSubtitle: Bilingual = {
  ca: "Descobreix les últimes novetats de Netgar, articles d'interès i continguts sobre el sector de la neteja professional.",
  es: "Descubre las últimas novedades de Netgar, artículos de interés y contenidos sobre el sector de la limpieza profesional.",
};

const categories = [
  { id: "todos", label: { ca: "Tots", es: "Todos" } },
  { id: "actualitat", label: { ca: "Actualitat", es: "Actualidad" } },
  { id: "guies", label: { ca: "Guies", es: "Guías" } },
  { id: "blogs", label: { ca: "Blogs", es: "Blogs" } },
  { id: "casos-exit", label: { ca: "Casos d'èxit", es: "Casos de éxito" } },
  { id: "sostenibilitat", label: { ca: "Sostenibilitat i medi ambient", es: "Sostenibilidad y medio ambiente" } },
];

export function ActualitatPage() {
  const { lang } = useLanguage();
  const copy = (value: Bilingual) => value[lang];
  const [active, setActive] = useState<string>("todos");

  return (
    <>
      <section className="actualitat-hero">
        <div className="home-shell py-24 md:py-32 lg:py-40">
          <Reveal className="max-w-4xl">
            <p className="section-kicker">Netgar · {lang === "ca" ? "Actualitat" : "Actualidad"}</p>
            <h1 className="page-title mt-8">{copy(heroTitle)}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:mt-10 md:text-xl">
              {copy(heroSubtitle)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="category-section">
        <div className="home-shell pb-20 md:pb-28">
          <Reveal delay={120}>
            <div
              className="category-bar"
              role="tablist"
              aria-label={lang === "ca" ? "Categories d'actualitat" : "Categorías de actualidad"}
            >
              {categories.map((category) => {
                const isActive = active === category.id;
                return (
                  <Button
                    variant="ghost"
                    key={category.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(category.id)}
                    className={`category-pill ${isActive ? "category-pill-active" : ""}`}
                  >
                    {copy(category.label)}
                  </Button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
