import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";

type Bilingual = Record<Language, string>;

const heroTitle: Bilingual = {
  ca: "Actualitat i coneixement del sector.",
  es: "Actualitat i coneixement del sector.",
};

const heroSubtitle: Bilingual = {
  ca: "Descobreix les últimes novetats de Netgar, articles d'interès i continguts sobre el sector de la neteja professional.",
  es: "Descobreix les últimes novetats de Netgar, articles d'interès i continguts sobre el sector de la neteja professional.",
};

const categories = [
  { id: "todos", label: "Todos" },
  { id: "actualitat", label: "Actualitat" },
  { id: "guies", label: "Guies" },
  { id: "blogs", label: "Blogs" },
  { id: "casos-exit", label: "Casos d'èxit" },
  { id: "sostenibilitat", label: "Sostenibilitat i medi ambient" },
];

export function ActualitatPage() {
  const { lang } = useLanguage();
  const copy = (value: Bilingual) => value[lang];
  const [active, setActive] = useState(categories[0].id);

  return (
    <>
      <section className="actualitat-hero">
        <div className="home-shell py-24 md:py-32 lg:py-40">
          <Reveal className="max-w-4xl">
            <p className="section-kicker">Netgar · Actualitat</p>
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
              aria-label="Categories d'actualitat"
            >
              {categories.map((category) => {
                const isActive = active === category.id;
                return (
                  <button
                    key={category.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(category.id)}
                    className={`category-pill ${isActive ? "category-pill-active" : ""}`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
