import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/lib/i18n";

const URL = "https://netgar-clean-control.lovable.app/actualitat/blogs/com-dimensionar-pla-de-neteja";
const TITLE = "Com es dimensiona un pla de neteja professional | Netgar";
const DESC = "Metres quadrats, usos, persones i horaris: les dades que determinen hores, freqüències i productes d'un pla de neteja.";

type Sec = { h: string; p: string[]; list?: string[] };

const CONTENT: Record<"ca" | "es", { kicker: string; title: string; lead: string; back: string; read: string; sections: Sec[] }> = {
  ca: {
    kicker: "Blog · Planificació",
    title: "Com es dimensiona un pla de neteja professional",
    lead: "Un bon servei de neteja no comença amb el carro i la baieta, sinó amb dades. Aquestes són les preguntes que fem abans de proposar hores, freqüències i productes.",
    back: "Tornar als blogs",
    read: "Lectura de 4 minuts",
    sections: [
      { h: "1. Superfície i tipus d'espai", p: ["No és el mateix netejar 500 m² d'oficines diàfanes que 500 m² de vestidors, lavabos i zones de producció. Classifiquem cada zona segons el seu ús i el seu nivell de risc higiènic."], list: ["Zones nobles: recepció, despatxos, sales de reunions.", "Zones humides: lavabos, vestidors, cuines.", "Zones tècniques o de producció.", "Zones de pas: passadissos, escales, ascensors."] },
      { h: "2. Persones i intensitat d'ús", p: ["El nombre de persones que hi ha cada dia —treballadors, clients, alumnes o pacients— marca la brutícia real. Un lavabo amb 20 usos diaris no necessita la mateixa freqüència que un amb 200."] },
      { h: "3. Horaris i franges disponibles", p: ["Definim quan es pot netejar sense interferir en l'activitat: abans d'obrir, en franges centrals o en acabar la jornada. Això condiciona el nombre de persones de l'equip i la durada de cada servei."] },
      { h: "4. Freqüències per tasca", p: ["Cada tasca té la seva periodicitat: diària, setmanal, mensual o puntual. Els punts de contacte (manetes, interruptors, botons d'ascensor) solen requerir un repàs diari; els vidres o les neteges a fons, una programació periòdica."] },
      { h: "5. Productes, maquinària i control", p: ["Amb tot això escollim productes adequats a cada superfície, maquinària si cal i el sistema de supervisió: inspeccions periòdiques i, quan és necessari, anàlisis microbiològiques que verifiquen el resultat."] },
      { h: "El resultat: un pla mesurable", p: ["Un pla ben dimensionat evita tant el sobrecost com la neteja insuficient. I, sobretot, permet revisar-lo amb dades quan l'activitat canvia."] },
    ],
  },
  es: {
    kicker: "Blog · Planificación",
    title: "Cómo se dimensiona un plan de limpieza profesional",
    lead: "Un buen servicio de limpieza no empieza con el carro y la bayeta, sino con datos. Estas son las preguntas que hacemos antes de proponer horas, frecuencias y productos.",
    back: "Volver a los blogs",
    read: "Lectura de 4 minutos",
    sections: [
      { h: "1. Superficie y tipo de espacio", p: ["No es lo mismo limpiar 500 m² de oficinas diáfanas que 500 m² de vestuarios, aseos y zonas de producción. Clasificamos cada zona según su uso y su nivel de riesgo higiénico."], list: ["Zonas nobles: recepción, despachos, salas de reuniones.", "Zonas húmedas: aseos, vestuarios, cocinas.", "Zonas técnicas o de producción.", "Zonas de paso: pasillos, escaleras, ascensores."] },
      { h: "2. Personas e intensidad de uso", p: ["El número de personas que hay cada día —trabajadores, clientes, alumnos o pacientes— marca la suciedad real. Un aseo con 20 usos diarios no necesita la misma frecuencia que uno con 200."] },
      { h: "3. Horarios y franjas disponibles", p: ["Definimos cuándo se puede limpiar sin interferir en la actividad: antes de abrir, en franjas centrales o al acabar la jornada. Esto condiciona el número de personas del equipo y la duración de cada servicio."] },
      { h: "4. Frecuencias por tarea", p: ["Cada tarea tiene su periodicidad: diaria, semanal, mensual o puntual. Los puntos de contacto (manillas, interruptores, botones de ascensor) suelen requerir un repaso diario; los cristales o las limpiezas a fondo, una programación periódica."] },
      { h: "5. Productos, maquinaria y control", p: ["Con todo ello escogemos productos adecuados a cada superficie, maquinaria si hace falta y el sistema de supervisión: inspecciones periódicas y, cuando es necesario, análisis microbiológicos que verifican el resultado."] },
      { h: "El resultado: un plan medible", p: ["Un plan bien dimensionado evita tanto el sobrecoste como la limpieza insuficiente. Y, sobre todo, permite revisarlo con datos cuando la actividad cambia."] },
    ],
  },
};

export const Route = createFileRoute("/actualitat/blogs_/com-dimensionar-pla-de-neteja")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: CONTENT.ca.title, description: DESC, inLanguage: "ca", author: { "@type": "Organization", name: "Netgar" }, mainEntityOfPage: URL }) }],
  }),
  component: Article,
});

function Article() {
  const { lang } = useLanguage();
  const c = CONTENT[lang === "ca" ? "ca" : "es"];
  return (
    <>
      <article className="home-shell py-20 md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <Link to="/actualitat/blogs" className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary">
            <ChevronLeft className="size-3.5" />
            {c.back}
          </Link>
          <p className="section-kicker mt-8">{c.kicker}</p>
          <h1 className="page-title mt-4">{c.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">{c.read}</p>
          <p className="mt-9 text-lg leading-8 text-muted-foreground md:text-xl">{c.lead}</p>
          {c.sections.map((s) => (
            <section key={s.h} className="mt-12 border-t border-border pt-8">
              <h2 className="text-xl font-medium leading-snug md:text-2xl">{s.h}</h2>
              {s.p.map((p) => <p key={p} className="mt-4 leading-8 text-muted-foreground">{p}</p>)}
              {s.list && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground marker:text-primary">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
            </section>
          ))}
        </Reveal>
      </article>
      <PageCta />
    </>
  );
}
