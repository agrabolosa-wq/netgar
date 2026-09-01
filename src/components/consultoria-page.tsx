import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  ClipboardCheck,
  FileSearch,
  FlaskConical,
  GraduationCap,
  LineChart,
  Minus,
  Plus,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import auditImage from "@/assets/netgar-consultoria-auditoria.jpg.asset.json";

const VALUE_POINTS = [
  { icon: FileSearch, title: "Diagnòstic objectiu", text: "Analitzem l'estat real de la neteja amb criteris tècnics, no impressions: superfícies, freqüències, productes, registres i punts crítics." },
  { icon: ShieldCheck, title: "Compliment garantit", text: "Traduïm els requisits de licitacions, auditories i inspeccions en documentació i pràctiques verificables." },
  { icon: Target, title: "Solucions a mida", text: "Cada plan s'adapta a la teva activitat, torns i recursos. Sense plantilles genèriques ni sobrecostos innecessaris." },
  { icon: LineChart, title: "Millora mesurable", text: "Definim indicadors de control per demostrar l'evolució del servei davant clients, auditors i direcció." },
];

const DEEP_DIVE = [
  {
    id: "plans",
    label: "Plans de neteja",
    icon: ClipboardCheck,
    lead: "Un pla de neteja ben construït és la base de tot: defineix què es neteja, com, amb què, cada quan i qui ho valida.",
    bullets: [
      "Inventari d'espais, superfícies i equipaments amb classificació per risc.",
      "Freqüències, mètodes i productes assignats a cada zona.",
      "Fitxes de treball clares per a cada torn i responsable.",
      "Registres de control i full de signatures preparats per auditoria.",
    ],
    deliverable: "Lliurable: pla de neteja documentat, fitxes de zona i quadre de freqüències.",
  },
  {
    id: "protocols",
    label: "Protocols",
    icon: ShieldCheck,
    lead: "Els protocols responen a les situacions que no poden improvisar-se: incidències, zones crítiques i requisits de seguretat alimentària.",
    bullets: [
      "Protocols de vessaments, contaminació creuada i al·lèrgens.",
      "Actuació en zones crítiques, sales netes i espais confinats.",
      "Dilucions, temps de contacte i compatibilitat de productes.",
      "Alineació amb APPCC, IFS, BRC i requisits d'inspecció sanitària.",
    ],
    deliverable: "Lliurable: manual de protocols, instruccions visuals i registres associats.",
  },
  {
    id: "formacions",
    label: "Formacions",
    icon: GraduationCap,
    lead: "Cap pla funciona si l'equip no el domina. Formem persones, no només documents.",
    bullets: [
      "Sessions pràctiques al mateix centre de treball i en el torn real.",
      "Tècniques, codis de color, ús segur de productes i maquinària.",
      "Formació específica per a responsables i supervisors.",
      "Material de suport, avaluació final i certificat d'assistència.",
    ],
    deliverable: "Lliurable: programa formatiu, material didàctic i registre de formació.",
  },
];

const PHASES = [
  { step: "01", title: "Visita i diagnòstic", text: "Recorregut tècnic de les instal·lacions, entrevistes amb els responsables i revisió de la documentació existent." },
  { step: "02", title: "Informe i prioritats", text: "Informe amb troballes, riscos, incompliments detectats i pla de millores ordenat per impacte i urgència." },
  { step: "03", title: "Implantació", text: "Desplegament de plans, protocols, rutes i formacions, amb acompanyament de l'equip durant el canvi." },
  { step: "04", title: "Seguiment i control", text: "Revisions periòdiques, indicadors de qualitat i ajustos continus per mantenir els estàndards en el temps." },
];

const SERVICES = [
  { icon: ClipboardCheck, title: "Plans de neteja", text: "Dissenyem plans de neteja a mida, adaptats a les característiques i necessitats específiques de cada espai." },
  { icon: ShieldCheck, title: "Protocols", text: "Elaborem protocols específics d'actuació (vessaments, zones crítiques, al·lèrgens, entre d'altres) adaptats a la teva activitat." },
  { icon: RouteIcon, title: "Rutes de treball", text: "Optimitzem les rutes i els temps de neteja per millorar l'eficiència sense comprometre la qualitat del servei." },
  { icon: Users, title: "Formació del personal", text: "Formem el teu equip, intern o extern, en tècniques, protocols i bones pràctiques de neteja." },
  { icon: FlaskConical, title: "Assessorament en productes", text: "T'assessorem en la selecció dels productes de neteja més adequats segons la normativa i les necessitats de la teva activitat." },
];

const SERVICE_ITEMS = [
  { icon: Sparkles, title: "Assessorament integral", text: "Acompanyem la teva empresa en tot el procés: des del diagnòstic inicial fins a la implementació de les millores necessàries, amb un seguiment continu adaptat als teus objectius.", featured: true },
  ...SERVICES.map((s) => ({ ...s, featured: false })),
];

const FRAMEWORKS = ["ISO 9001", "ISO 14001", "APPCC", "IFS", "BRC", "Licitacions públiques", "Inspeccions sanitàries", "Seguretat laboral"];

const FAQS = [
  { q: "Cal contractar el servei de neteja de Netgar?", a: "No. La consultoria és independent: pot anar vinculada al nostre servei de neteja o funcionar de manera totalment autònoma amb el teu equip intern o un altre proveïdor." },
  { q: "Quant temps triga un diagnòstic?", a: "En poques setmanes disposes de l'informe complet. El calendari exacte depèn del nombre de centres i de la complexitat de l'activitat." },
  { q: "Serveix per preparar una licitació?", a: "Sí. Preparem la documentació tècnica de neteja que exigeixen els plecs: plans, protocols, freqüències, productes i control de qualitat." },
  { q: "També formeu personal intern?", a: "Sí. Formem tant equips interns com equips externs, adaptant el contingut al seu nivell i al tipus d'instal·lació." },
];

export function ConsultoriaPage() {
  const [activeTab, setActiveTab] = useState<string>("plans");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const active = DEEP_DIVE.find((item) => item.id === activeTab) ?? DEEP_DIVE[0]!;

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
        <Reveal delay={140} className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
          {["Auditoria tècnica", "Plans i protocols", "Formació d'equips", "Suport en licitacions"].map((item) => (
            <span key={item} className="consultoria-hero-tag">{item}</span>
          ))}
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

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">El valor de treballar amb nosaltres</p>
          <h2 className="section-title mt-4">Rigor tècnic, aplicat al teu dia a dia</h2>
        </Reveal>
        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_POINTS.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70} className="consultoria-value">
              <span className="consultoria-card-icon"><Icon aria-hidden="true" /></span>
              <h3 className="mt-5 text-lg font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden py-24 md:py-32">
      <AmbientDecor variant="c" />
      <div className="home-shell relative z-10">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">En profunditat</p>
          <h2 className="section-title mt-4">Plans, protocols i formacions</h2>
          <DrawLine className="mt-8 max-w-[18rem]" />
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div className="consultoria-tabs" role="tablist" aria-label="Àrees de consultoria">
          {DEEP_DIVE.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={activeTab === id}
              aria-controls={`panel-${id}`}
              className="consultoria-tab"
              data-active={activeTab === id ? "true" : undefined}
              onClick={() => setActiveTab(id)}
            >
              <Icon aria-hidden="true" />
              {label}
            </button>
          ))}
          </div>
        </Reveal>

        <div
          key={active.id}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="consultoria-panel mt-8"
        >
          <div className="grid gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-5">
              <h3 className="text-2xl font-medium md:text-3xl">{active.label}</h3>
              <p className="mt-5 leading-8 text-muted-foreground">{active.lead}</p>
              <p className="consultoria-deliverable mt-8">{active.deliverable}</p>
            </div>
            <ul className="md:col-span-6 md:col-start-7 space-y-5">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-4">
                  <Check aria-hidden="true" className="consultoria-check" />
                  <span className="leading-7 text-muted-foreground">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Metodologia</p>
          <h2 className="section-title mt-4">Com treballem, fase per fase</h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PHASES.map(({ step, title, text }, index) => (
            <Reveal key={step} delay={index * 80} className="consultoria-phase">
              <span className="consultoria-phase-step">{step}</span>
              <h3 className="mt-5 text-lg font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden py-24 md:py-32">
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

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell grid gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <span className="consultoria-card-icon"><BookOpenCheck aria-hidden="true" /></span>
          <h2 className="section-title mt-6">Marcs de referència amb què treballem</h2>
          <p className="mt-6 leading-8 text-muted-foreground">Coneixem els requisits que els auditors, els plecs de licitació i les inspeccions demanen a la neteja, i els deixem documentats i preparats per ser revisats.</p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-6 md:col-start-7">
          <ul className="flex flex-wrap gap-3">
            {FRAMEWORKS.map((item) => (
              <li key={item} className="consultoria-chip">{item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Dubtes freqüents</p>
          <h2 className="section-title mt-4">Preguntes habituals</h2>
        </Reveal>
        <div className="mt-12 max-w-[52rem] border-t border-border">
          {FAQS.map(({ q, a }, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={q} className="consultoria-faq">
                <button
                  type="button"
                  className="consultoria-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span className="text-left text-lg font-medium">{q}</span>
                  {isOpen ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                </button>
                <div className="consultoria-faq-panel" data-open={isOpen ? "true" : undefined}>
                  <p className="pb-6 leading-8 text-muted-foreground">{a}</p>
                </div>
              </div>
            );
          })}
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
