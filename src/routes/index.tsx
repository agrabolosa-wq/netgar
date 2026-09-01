import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { ImpactNumbers } from "@/components/impact-numbers";
import { useLanguage } from "@/lib/i18n";
import food from "@/assets/netgar-food.jpg.asset.json";
import lab from "@/assets/netgar-lab.jpg.asset.json";
import green from "@/assets/netgar-sustainability.jpg.asset.json";
import hero from "@/assets/netgar-hero-cleaning.jpg.asset.json";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Netgar | Neteja professional a Olot" }, { name: "description", content: "Neteja professional B2B amb qualitat ISO, control d’incidències i gestió ambiental certificada a Girona." }, { property: "og:title", content: "Netgar | Neteja professional sota control" }, { property: "og:description", content: "Solucions de neteja professional per a empreses exigents." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/" }] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  const { lang } = useLanguage(); const ca = lang === "ca";
  const seeds = [
    { n:"01", to:"/qui-som" as const, title:ca?"L'equip":"El equipo", text:ca?"Una empresa familiar, un equip estable i una manera rigorosa de fer.":"Una empresa familiar, un equipo estable y una forma rigurosa de hacer.", image:lab.url },
    { n:"02", to:"/solucions" as const, title:ca?"Solucions":"Soluciones", text:ca?"Respostes específiques per a espais on la neteja és crítica.":"Respuestas específicas para espacios donde la limpieza es crítica.", image:food.url },
    { n:"03", to:"/sostenibilitat" as const, title:ca?"Sostenibilitat":"Sostenibilidad", text:ca?"Gestió ambiental mesurable, certificada i sense gestos buits.":"Gestión ambiental medible, certificada y sin gestos vacíos.", image:green.url },
  ];
  const steps = ca ? ["Analitzem","Planifiquem","Executem","Supervisem","Millorem"] : ["Analizamos","Planificamos","Ejecutamos","Supervisamos","Mejoramos"];
  return <>
    <section className="netgar-hero relative min-h-[calc(100svh-78px)] overflow-hidden"><img src={hero.url} alt="Espai professional net i ordenat, amb llum natural i detalls vegetals" width={1920} height={1280} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[64%_center]"/><div className="hero-wash absolute inset-0"/><div className="home-shell relative z-10 flex min-h-[calc(100svh-78px)] flex-col pb-8 pt-16 sm:pt-20 lg:pt-24"><p className="hero-label section-kicker">{ca?"Neteja professional · Olot":"Limpieza profesional · Olot"}</p><h1 className="mt-8 max-w-[48rem] font-display text-[clamp(3.6rem,13vw,5.2rem)] font-semibold leading-[.92] md:mt-10 md:text-[clamp(5.5rem,7vw,7.75rem)]"><span className="hero-line block"><span>{ca?"No només netegem.":"No solo limpiamos."}</span></span><span className="hero-line hero-line-second block text-primary"><span>{ca?"Resolem.":"Resolvemos."}</span></span></h1><div className="hero-support mt-10 max-w-[44rem] border-t border-foreground/20 pt-7 md:mt-14"><p className="max-w-[35rem] text-lg leading-8 text-foreground/75 md:text-xl">{ca?"Rigor, seguiment i resposta perquè cada espai estigui sempre sota control.":"Rigor, seguimiento y respuesta para que cada espacio esté siempre bajo control."}</p><div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center"><Button asChild variant="editorial" size="lg"><Link to="/contacte" hash="sollicitud-visita">{ca?"Sol·licita una visita":"Solicita una visita"}<ArrowRight/></Link></Button><Link to="/metode-netgar" className="editorial-cta group inline-flex items-center gap-3 pb-1 text-sm font-semibold text-foreground">{ca?"Coneix com treballem":"Conoce cómo trabajamos"}</Link></div></div><Button variant="ghost" size="icon" aria-label={ca?"Anar a la secció següent":"Ir a la siguiente sección"} onClick={() => document.querySelector(".netgar-hero + section")?.scrollIntoView({ behavior: "smooth" })} className="hero-scroll mt-auto -ml-3 text-primary hover:bg-transparent"><ArrowDown className="size-5"/></Button></div></section>
    <ImpactNumbers ca={ca} />
    <section className="home-solutions relative overflow-hidden py-24 md:py-36"><AmbientDecor /><div className="home-shell relative z-10"><div className="mb-20 grid gap-8 md:grid-cols-12"><p className="section-kicker md:col-span-4">{ca?"Solucions que comencen escoltant":"Soluciones que empiezan escuchando"}</p><DrawLine shape="curve" className="md:col-span-4 md:col-start-6 md:-mb-4" /><h2 className="section-title md:col-span-7 md:col-start-6">{ca?"Cada entorn té una exigència. Cada incidència, una resposta.":"Cada entorno tiene una exigencia. Cada incidencia, una respuesta."}</h2></div><div className="space-y-28 md:space-y-40">{seeds.map((s,i)=><Reveal key={s.to}><Link to={s.to} className="solution-band group grid gap-8 md:grid-cols-12 md:items-end"><div className={i%2?"md:order-2 md:col-span-4 md:col-start-9":"md:col-span-4"}><span className="text-sm font-semibold text-primary">{s.n}</span><h3 className="mt-8 text-4xl font-medium md:text-5xl">{s.title}</h3><p className="mt-6 max-w-md leading-7 text-muted-foreground">{s.text}</p><span className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary">{ca?"Conèixer més":"Conocer más"}<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></span></div><div className={`overflow-hidden bg-muted md:col-span-7 ${i%2?"md:order-1":"md:col-start-6"}`}><img src={s.image} alt="" width={1600} height={1056} loading="lazy" className="photo-reveal aspect-[16/10] h-full w-full object-cover group-hover:photo-reveal-active"/></div></Link></Reveal>)}</div></div></section>
    <section className="relative overflow-hidden bg-brand-soft py-24 md:py-36"><AmbientDecor variant="b" /><div className="home-shell relative z-10 grid gap-16 lg:grid-cols-12"><div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"><p className="section-kicker">04 · {ca?"Mètode Netgar":"Método Netgar"}</p><h2 className="section-title mt-8">{ca?"El control no és un resultat. És el":"El control no es un resultado. Es el"} <span className="text-primary">{ca?"mètode.":"método."}</span></h2><p className="mt-8 max-w-md leading-7 text-muted-foreground">{ca?"Un sistema de treball auditable que transforma cada necessitat en un pla clar.":"Un sistema de trabajo auditable que transforma cada necesidad en un plan claro."}</p></div><div className="divide-y divide-primary/20 border-y border-primary/20 lg:col-span-6 lg:col-start-7">{steps.map((step,i)=><Reveal key={step} delay={i*80} className="flex min-h-36 items-center gap-10"><span className="text-sm font-semibold text-primary">{String(i+1).padStart(2,"0")}</span><p className="text-3xl font-medium md:text-4xl">{step}</p></Reveal>)}</div></div></section>
    <section className="home-shell py-24 md:py-32"><Reveal><Link to="/actualitat" className="group grid border-y border-border py-14 md:grid-cols-12 md:items-center"><span className="text-sm font-semibold text-primary md:col-span-2">05</span><div className="md:col-span-7"><p className="section-kicker text-muted-foreground">{ca?"Actualitat":"Actualidad"}</p><h2 className="mt-5 text-3xl font-medium md:text-5xl">{ca?"Coneixement que millora el servei":"Conocimiento que mejora el servicio"}</h2></div><ArrowUpRight className="mt-6 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:col-start-12 md:mt-0"/></Link></Reveal></section>
<section className="relative overflow-hidden border-y border-border bg-surface py-24 md:py-32">
  <AmbientDecor variant="c" />
  <div className="home-shell relative z-10 grid gap-12 md:grid-cols-12 md:items-end">
    <div className="md:col-span-8">
      <p className="section-kicker">{ca?"T'ajudem a decidir":"Te ayudamos a decidir"}</p>
      <h2 className="mt-8 max-w-4xl text-4xl font-medium leading-[1.05] md:text-6xl lg:text-7xl">{ca?"Cada espai té una solució. Nosaltres la trobem.":"Cada espacio tiene una solución. Nosotros la encontramos."}</h2>
    </div>
    <div className="md:col-span-4 md:col-start-9 md:flex md:justify-end">
      <Button asChild variant="editorial" size="lg" className="group"><Link to="/contacte">{ca?"Sol·licita una visita":"Solicita una visita"}<ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></Link></Button>
    </div>
  </div>
</section>
  </>;
}
