import { Link } from "@tanstack/react-router";
import { ArrowRight, ClipboardCheck, FlaskConical, Route as RouteIcon, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import auditImage from "@/assets/netgar-consultoria-auditoria.jpg.asset.json";

const SERVICES = [
  { icon: ClipboardCheck, title: "Plans de neteja", text: "Dissenyem plans de neteja a mida, adaptats a les característiques i necessitats específiques de cada espai." },
  { icon: ShieldCheck, title: "Protocols", text: "Elaborem protocols específics d'actuació (vessaments, zones crítiques, al·lèrgens, entre d'altres) adaptats a la teva activitat." },
  { icon: RouteIcon, title: "Rutes de treball", text: "Optimitzem les rutes i els temps de neteja per millorar l'eficiència sense comprometre la qualitat del servei." },
  { icon: Users, title: "Formació del personal", text: "Formem el teu equip, intern o extern, en tècniques, protocols i bones pràctiques de neteja." },
  { icon: FlaskConical, title: "Assessorament en productes", text: "T'assessorem en la selecció dels productes de neteja més adequats segons la normativa i les necessitats de la teva activitat." },
];

export function ConsultoriaPage() {
  return <>
    <section className="consultoria-hero relative overflow-hidden">
      <AmbientDecor />
      <div className="home-shell relative z-10 py-20 md:py-28 lg:py-36">
        <Reveal className="max-w-4xl">
          <p className="section-kicker">Netgar · Consultoria</p>
          <DrawLine className="mt-6 max-w-[14rem]" />
          <h1 className="page-title mt-4">Vols saber si la neteja de la teva empresa compleix els estàndards?</h1>
          <p className="mt-10 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">T'ajudem a auditar, planificar i millorar la neteja de la teva empresa, amb el suport tècnic necessari per complir normatives, certificacions i requisits de licitació.</p>
        </Reveal>
      </div>
    </section>

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-6">
          <div className="consultoria-media">
            <img src={auditImage.url} alt="Tècnica de Netgar revisant amb tauleta l'estat de neteja d'unes instal·lacions" width={1600} height={1200} loading="lazy" className="photo-reveal h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={120} className="md:col-span-5 md:col-start-8">
          <div className="text-center md:text-left">
            <p className="text-xl leading-8 text-foreground md:text-2xl md:leading-9">En poques setmanes, t'oferim una anàlisi objectiva de la situació actual i les millores necessàries per assolir els estàndards que la teva empresa necessita.</p>
            <Button asChild variant="editorial" size="lg" className="mt-10">
              <Link to="/contacte" hash="sollicitud-visita">Sol·licita un diagnòstic de la teva neteja<ArrowRight /></Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="home-shell">
        <Reveal className="mx-auto max-w-[46rem] space-y-8 text-center">
          <p className="text-lg leading-8 text-muted-foreground">Comptar amb una empresa de neteja no sempre és suficient. Moltes organitzacions necessiten anar més enllà: complir amb requisits de licitacions públiques, implantar sistemes de gestió de qualitat, medi ambient, seguretat laboral o seguretat alimentària (IFS, BRC, APPCC, entre d'altres), o superar inspeccions sanitàries amb garanties.</p>
          <p className="text-lg leading-8 text-muted-foreground">A Netgar treballem al costat de les empreses que necessiten una neteja que respecti aquests requisits i s'adapti a les seves necessitats reals, oferint un assessorament tècnic especialitzat que pot anar vinculat, o no, al nostre servei de neteja.</p>
        </Reveal>
      </div>
    </section>

    <section className="relative overflow-hidden pb-24 md:pb-32">
      <AmbientDecor variant="c" />
      <div className="home-shell relative z-10">
        <Reveal className="max-w-3xl">
          <h2 className="section-title">Els nostres serveis de consultoria</h2>
        </Reveal>

        <Reveal delay={80} className="consultoria-featured mt-14 md:mt-20">
          <span className="consultoria-featured-icon"><Sparkles aria-hidden="true" /></span>
          <div>
            <h3 className="text-2xl font-medium md:text-3xl">Assessorament integral</h3>
            <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">Acompanyem la teva empresa en tot el procés: des del diagnòstic inicial fins a la implementació de les millores necessàries, amb un seguiment continu adaptat als teus objectius.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70} className="consultoria-card">
              <span className="consultoria-card-icon"><Icon aria-hidden="true" /></span>
              <h3 className="mt-6 text-xl font-medium">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="consultoria-final">
      <div className="home-shell py-24 text-center md:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-medium leading-tight md:text-5xl">Parlem del que necessita la teva empresa</h2>
          <p className="mt-8 text-lg leading-8 opacity-85">Cada empresa té reptes diferents. Contacta amb nosaltres i t'ajudarem a trobar la solució de consultoria que millor s'adapti a les teves necessitats.</p>
          <Button asChild size="lg" className="consultoria-final-cta mt-12">
            <Link to="/contacte">Contacta amb nosaltres<ArrowRight /></Link>
          </Button>
        </Reveal>
      </div>
    </section>
  </>;
}
