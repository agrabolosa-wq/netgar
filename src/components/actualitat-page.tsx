import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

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
  { id: "actualitat", label: { ca: "Notícies i casos d'èxit", es: "Noticias y casos de éxito" } },
  { id: "blogs", label: { ca: "Blog i guies", es: "Blog y guías" } },
];


const entries = [
  { cat: "blogs", to: "/actualitat/blogs/netgar-30-anys", type: { ca: "Article", es: "Artículo" }, title: { ca: "30 anys de Netgar", es: "30 años de Netgar" }, text: { ca: "De pares a fills: la trajectòria que recull el Diari de Girona.", es: "De padres a hijos: la trayectoria que recoge el Diari de Girona." } },
  { cat: "blogs", to: "/actualitat/blogs/com-dimensionar-pla-de-neteja", type: { ca: "Article", es: "Artículo" }, title: { ca: "Com es dimensiona un pla de neteja professional", es: "Cómo se dimensiona un plan de limpieza profesional" }, text: { ca: "Els cinc factors que determinen freqüències, hores i recursos d'un servei.", es: "Los cinco factores que determinan frecuencias, horas y recursos de un servicio." } },
  { cat: "blogs", to: "/actualitat/blogs/netejar-desinfectar-esterilitzar", type: { ca: "Article", es: "Artículo" }, title: { ca: "Netejar, desinfectar o esterilitzar: no és el mateix", es: "Limpiar, desinfectar o esterilizar: no es lo mismo" }, text: { ca: "Tres nivells d'higiene i com es verifica cadascun.", es: "Tres niveles de higiene y cómo se verifica cada uno." } },
  { cat: "blogs", to: "/actualitat/guies/neteja-industria-alimentaria", type: { ca: "Guia", es: "Guía" }, title: { ca: "Neteja i desinfecció a la indústria alimentària", es: "Limpieza y desinfección en la industria alimentaria" }, text: { ca: "Normativa, pla, punts crítics i registres.", es: "Normativa, plan, puntos críticos y registros." } },
  { cat: "blogs", to: "/actualitat/blogs", type: { ca: "Blog i guies", es: "Blog y guías" }, title: { ca: "Tots els articles i guies", es: "Todos los artículos y guías" }, text: { ca: "Reflexions i criteris pràctics sobre higiene, organització i qualitat.", es: "Reflexiones y criterios prácticos sobre higiene, organización y calidad." } },
  { cat: "actualitat", to: "/actualitat/noticies", type: { ca: "Notícies i casos d'èxit", es: "Noticias y casos de éxito" }, title: { ca: "Notícies i casos d'èxit", es: "Noticias y casos de éxito" }, text: { ca: "Novetats de l'empresa i entorns on treballem cada dia.", es: "Novedades de la empresa y entornos donde trabajamos cada día." } },
] as const;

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
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {entries.filter((e) => active === "todos" || e.cat === active).map((e) => (
              <article key={e.to} className="group bg-background">
                <Link to={e.to} className="flex h-full flex-col p-8 md:p-10">
                  <p className="section-kicker">{copy(e.type)}</p>
                  <h2 className="title-sm mt-6 group-hover:text-primary">{copy(e.title)}</h2>
                  <p className="mt-4 text-muted-foreground">{copy(e.text)}</p>
                  <span className="mt-auto pt-10 inline-flex items-center gap-2 text-sm font-medium text-primary">{lang === "ca" ? "Veure més" : "Ver más"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
