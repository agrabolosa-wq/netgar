import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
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

export function ConsultoriaPage() {
  const { lang } = useLanguage();
  const copy = (ca: string, es: string) => lang === "ca" ? ca : es;
  const [activeTab, setActiveTab] = useState<string>("plans");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const VALUE_POINTS = [
    { icon: FileSearch, title: copy("Diagnòstic objectiu", "Diagnóstico objetivo"), text: copy("Analitzem l'estat real de la neteja amb criteris tècnics, no impressions: superfícies, freqüències, productes, registres i punts crítics.", "Analizamos el estado real de la limpieza con criterios técnicos, no impresiones: superficies, frecuencias, productos, registros y puntos críticos.") },
    { icon: ShieldCheck, title: copy("Compliment garantit", "Cumplimiento garantizado"), text: copy("Traduïm els requisits de licitacions, auditories i inspeccions en documentació i pràctiques verificables.", "Traducimos los requisitos de licitaciones, auditorías e inspecciones en documentación y prácticas verificables.") },
    { icon: Target, title: copy("Solucions a mida", "Soluciones a medida"), text: copy("Cada pla s'adapta a la teva activitat, torns i recursos. Sense plantilles genèriques ni sobrecostos innecessaris.", "Cada plan se adapta a tu actividad, turnos y recursos. Sin plantillas genéricas ni sobrecostes innecesarios.") },
    { icon: LineChart, title: copy("Millora mesurable", "Mejora medible"), text: copy("Definim indicadors de control per demostrar l'evolució del servei davant clients, auditors i direcció.", "Definimos indicadores de control para demostrar la evolución del servicio ante clientes, auditores y dirección.") },
  ];

  const DEEP_DIVE = [
    {
      id: "plans",
      label: copy("Plans de neteja", "Planes de limpieza"),
      icon: ClipboardCheck,
      lead: copy("Un pla de neteja ben construït és la base de tot: defineix què es neteja, com, amb què, cada quan i qui ho valida.", "Un plan de limpieza bien elaborado es la base de todo: define qué se limpia, cómo, con qué, con qué frecuencia y quién lo valida."),
      bullets: [
        copy("Inventari d'espais, superfícies i equipaments amb classificació per risc.", "Inventario de espacios, superficies y equipamientos con clasificación por riesgo."),
        copy("Freqüències, mètodes i productes assignats a cada zona.", "Frecuencias, métodos y productos asignados a cada zona."),
        copy("Fitxes de treball clares per a cada torn i responsable.", "Fichas de trabajo claras para cada turno y responsable."),
        copy("Registres de control i full de signatures preparats per auditoria.", "Registros de control y hojas de firmas preparados para auditoría."),
      ],
      deliverable: copy("Lliurable: pla de neteja documentat, fitxes de zona i quadre de freqüències.", "Entregable: plan de limpieza documentado, fichas de zona y cuadro de frecuencias."),
    },
    {
      id: "protocols",
      label: copy("Protocols", "Protocolos"),
      icon: ShieldCheck,
      lead: copy("Els protocols responen a les situacions que no poden improvisar-se: incidències, zones crítiques i requisits de seguretat alimentària.", "Los protocolos responden a las situaciones que no pueden improvisarse: incidencias, zonas críticas y requisitos de seguridad alimentaria."),
      bullets: [
        copy("Protocols de vessaments, contaminació creuada i al·lèrgens.", "Protocolos de derrames, contaminación cruzada y alérgenos."),
        copy("Actuació en zones crítiques, sales netes i espais confinats.", "Actuación en zonas críticas, salas limpias y espacios confinados."),
        copy("Dilucions, temps de contacte i compatibilitat de productes.", "Diluciones, tiempos de contacto y compatibilidad de productos."),
        copy("Verificació amb anàlisis microbiològiques: mostrejos de superfícies, aigua i aire amb informe de resultats.", "Verificación con análisis microbiológicos: muestreos de superficies, agua y aire con informe de resultados."),
        copy("Alineació amb APPCC, IFS, BRC i requisits d'inspecció sanitària.", "Alineación con APPCC, IFS, BRC y requisitos de inspección sanitaria."),
      ],
      deliverable: copy("Lliurable: manual de protocols, instruccions visuals i registres associats.", "Entregable: manual de protocolos, instrucciones visuales y registros asociados."),
    },
    {
      id: "formacions",
      label: copy("Formacions", "Formaciones"),
      icon: GraduationCap,
      lead: copy("Cap pla funciona si l'equip no el domina. Formem persones, no només documents.", "Ningún plan funciona si el equipo no lo domina. Formamos personas, no solo documentos."),
      bullets: [
        copy("Sessions pràctiques al mateix centre de treball i en el torn real.", "Sesiones prácticas en el propio centro de trabajo y en el turno real."),
        copy("Tècniques, codis de color, ús segur de productes i maquinària.", "Técnicas, códigos de color, uso seguro de productos y maquinaria."),
        copy("Formació específica per a responsables i supervisors.", "Formación específica para responsables y supervisores."),
        copy("Material de suport, avaluació final i certificat d'assistència.", "Material de apoyo, evaluación final y certificado de asistencia."),
      ],
      deliverable: copy("Lliurable: programa formatiu, material didàctic i registre de formació.", "Entregable: programa formativo, material didáctico y registro de formación."),
    },
  ];

  const PHASES = [
    { step: "01", title: copy("Visita i diagnòstic", "Visita y diagnóstico"), text: copy("Recorregut tècnic de les instal·lacions, entrevistes amb els responsables i revisió de la documentació existent.", "Recorrido técnico de las instalaciones, entrevistas con los responsables y revisión de la documentación existente.") },
    { step: "02", title: copy("Informe i prioritats", "Informe y prioridades"), text: copy("Informe amb troballes, riscos, incompliments detectats i pla de millores ordenat per impacte i urgència.", "Informe con hallazgos, riesgos, incumplimientos detectados y plan de mejoras ordenado por impacto y urgencia.") },
    { step: "03", title: copy("Implantació", "Implantación"), text: copy("Desplegament de plans, protocols, rutes i formacions, amb acompanyament de l'equip durant el canvi.", "Despliegue de planes, protocolos, rutas y formaciones, con acompañamiento del equipo durante el cambio.") },
    { step: "04", title: copy("Seguiment i control", "Seguimiento y control"), text: copy("Revisions periòdiques, indicadors de qualitat i ajustos continus per mantenir els estàndards en el temps.", "Revisiones periódicas, indicadores de calidad y ajustes continuos para mantener los estándares en el tiempo.") },
  ];

  const SERVICES = [
    { icon: ClipboardCheck, title: copy("Plans de neteja", "Planes de limpieza"), text: copy("Dissenyem plans de neteja a mida, adaptats a les característiques i necessitats específiques de cada espai.", "Diseñamos planes de limpieza a medida, adaptados a las características y necesidades específicas de cada espacio.") },
    { icon: ShieldCheck, title: copy("Protocols", "Protocolos"), text: copy("Elaborem protocols específics d'actuació (vessaments, zones crítiques, al·lèrgens, entre d'altres) adaptats a la teva activitat.", "Elaboramos protocolos específicos de actuación (derrames, zonas críticas, alérgenos, entre otros) adaptados a tu actividad.") },
    { icon: RouteIcon, title: copy("Rutes de treball", "Rutas de trabajo"), text: copy("Optimitzem les rutes i els temps de neteja per millorar l'eficiència sense comprometre la qualitat del servei.", "Optimizamos las rutas y los tiempos de limpieza para mejorar la eficiencia sin comprometer la calidad del servicio.") },
    { icon: Users, title: copy("Formació del personal", "Formación del personal"), text: copy("Formem el teu equip, intern o extern, en tècniques, protocols i bones pràctiques de neteja.", "Formamos a tu equipo, interno o externo, en técnicas, protocolos y buenas prácticas de limpieza.") },
    { icon: FlaskConical, title: copy("Assessorament en productes", "Asesoramiento en productos"), text: copy("T'assessorem en la selecció dels productes de neteja més adequats segons la normativa i les necessitats de la teva activitat.", "Te asesoramos en la selección de los productos de limpieza más adecuados según la normativa y las necesidades de tu actividad.") },
  ];

  const SERVICE_ITEMS = [
    { icon: Sparkles, title: copy("Assessorament integral", "Asesoramiento integral"), text: copy("Acompanyem la teva empresa en tot el procés: des del diagnòstic inicial fins a la implementació de les millores necessàries, amb un seguiment continu adaptat als teus objectius.", "Acompañamos a tu empresa en todo el proceso: desde el diagnóstico inicial hasta la implementación de las mejoras necesarias, con un seguimiento continuo adaptado a tus objetivos."), featured: true },
    ...SERVICES.map((s) => ({ ...s, featured: false })),
  ];

  const FRAMEWORKS = ["ISO 9001", "ISO 14001", "APPCC", "IFS", "BRC", copy("Licitacions públiques", "Licitaciones públicas"), copy("Inspeccions sanitàries", "Inspecciones sanitarias"), copy("Seguretat laboral", "Seguridad laboral")];

  const FAQS = [
    { q: copy("Cal contractar el servei de neteja de Netgar?", "¿Es necesario contratar el servicio de limpieza de Netgar?"), a: copy("No. La consultoria és independent: pot anar vinculada al nostre servei de neteja o funcionar de manera totalment autònoma amb el teu equip intern o un altre proveïdor.", "No. La consultoría es independiente: puede estar vinculada a nuestro servicio de limpieza o funcionar de manera totalmente autónoma con tu equipo interno u otro proveedor.") },
    { q: copy("Quant temps triga un diagnòstic?", "¿Cuánto tarda un diagnóstico?"), a: copy("En poques setmanes disposes de l'informe complet. El calendari exacte depèn del nombre de centres i de la complexitat de l'activitat.", "En pocas semanas dispones del informe completo. El calendario exacto depende del número de centros y de la complejidad de la actividad.") },
    { q: copy("Serveix per preparar una licitació?", "¿Sirve para preparar una licitación?"), a: copy("Sí. Preparem la documentació tècnica de neteja que exigeixen els plecs: plans, protocols, freqüències, productes i control de qualitat.", "Sí. Preparamos la documentación técnica de limpieza que exigen los pliegos: planes, protocolos, frecuencias, productos y control de calidad.") },
    { q: copy("També formeu personal intern?", "¿También formáis al personal interno?"), a: copy("Sí. Formem tant equips interns com equips externs, adaptant el contingut al seu nivell i al tipus d'instal·lació.", "Sí. Formamos tanto a equipos internos como externos, adaptando el contenido a su nivel y al tipo de instalación.") },
    { q: copy("Feu anàlisis microbiològiques?", "¿Realizáis análisis microbiológicos?"), a: copy("Sí. Prenem mostres de superfícies, aigua i aire per verificar la higiene de manera objectiva, i interpretem els resultats per prioritzar les accions correctives necessàries.", "Sí. Tomamos muestras de superficies, agua y aire para verificar la higiene de manera objetiva, e interpretamos los resultados para priorizar las acciones correctivas necesarias.") },
  ];

  const active = DEEP_DIVE.find((item) => item.id === activeTab) ?? DEEP_DIVE[0];
  if (!active) return null;

  return <>
    <section className="consultoria-hero relative overflow-hidden">
      <AmbientDecor />
      <div className="home-shell relative z-10 py-20 md:py-28 lg:py-36">
        <Reveal className="max-w-4xl">
          <p className="section-kicker">{copy("Netgar · Consultoria", "Netgar · Consultoría")}</p>
          <DrawLine className="mt-6 max-w-[14rem]" />
          <h1 className="page-title mt-4">{copy("Vols saber si la neteja de la teva empresa compleix els estàndards?", "¿Quieres saber si la limpieza de tu empresa cumple los estándares?")}</h1>
          <p className="mt-10 max-w-3xl text-lg leading-8 text-muted-foreground md:text-xl">{copy("T'ajudem a auditar, planificar i millorar la neteja de la teva empresa, amb el suport tècnic necessari per complir normatives, certificacions i requisits de licitació.", "Te ayudamos a auditar, planificar y mejorar la limpieza de tu empresa, con el apoyo técnico necesario para cumplir normativas, certificaciones y requisitos de licitación.")}</p>
        </Reveal>
        <Reveal delay={140} className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
          {[copy("Auditoria tècnica", "Auditoría técnica"), copy("Plans i protocols", "Planes y protocolos"), copy("Formació d'equips", "Formación de equipos"), copy("Suport en licitacions", "Apoyo en licitaciones")].map((item) => (
            <span key={item} className="consultoria-hero-tag">{item}</span>
          ))}
        </Reveal>
      </div>
    </section>

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell grid items-center gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-6">
          <div className="consultoria-media">
            <img src={auditImage.url} alt={copy("Documentació d'auditoria sobre una taula amb lupa i tauleta en un espai net i lluminós", "Documentación de auditoría sobre una mesa con lupa y tableta en un espacio limpio y luminoso")} width={1536} height={1024} loading="lazy" className="photo-reveal h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal delay={120} className="md:col-span-5 md:col-start-8">
          <div className="text-center md:text-left">
            <p className="text-xl leading-8 text-foreground md:text-2xl md:leading-9">{copy("En poques setmanes, t'oferim una anàlisi objectiva de la situació actual i les millores necessàries per assolir els estàndards que la teva empresa necessita.", "En pocas semanas, te ofrecemos un análisis objetivo de la situación actual y las mejoras necesarias para alcanzar los estándares que tu empresa necesita.")}</p>
            <Button asChild variant="editorial" size="lg" className="mt-10">
              <Link to="/contacte" hash="sollicitud-visita">{copy("Sol·licita un diagnòstic de la teva neteja", "Solicita un diagnóstico de tu limpieza")}<ArrowRight /></Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="home-shell">
        <Reveal className="mx-auto max-w-[46rem] space-y-8 text-center">
          <p className="text-lg leading-8 text-muted-foreground">{copy("Comptar amb una empresa de neteja no sempre és suficient. Moltes organitzacions necessiten anar més enllà: complir amb requisits de licitacions públiques, implantar sistemes de gestió de qualitat, medi ambient, seguretat laboral o seguretat alimentària (IFS, BRC, APPCC, entre d'altres), o superar inspeccions sanitàries amb garanties.", "Contar con una empresa de limpieza no siempre es suficiente. Muchas organizaciones necesitan ir más allá: cumplir los requisitos de licitaciones públicas, implantar sistemas de gestión de calidad, medio ambiente, seguridad laboral o seguridad alimentaria (IFS, BRC, APPCC, entre otros), o superar inspecciones sanitarias con garantías.")}</p>
          <p className="text-lg leading-8 text-muted-foreground">{copy("A Netgar treballem al costat de les empreses que necessiten una neteja que respecti aquests requisits i s'adapti a les seves necessitats reals, oferint un assessorament tècnic especialitzat que pot anar vinculat, o no, al nostre servei de neteja.", "En Netgar trabajamos junto a las empresas que necesitan una limpieza que respete estos requisitos y se adapte a sus necesidades reales, ofreciendo un asesoramiento técnico especializado que puede estar vinculado, o no, a nuestro servicio de limpieza.")}</p>
        </Reveal>
      </div>
    </section>

    <section className="border-y border-border bg-surface py-20 md:py-28">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">{copy("El valor de treballar amb nosaltres", "El valor de trabajar con nosotros")}</p>
          <h2 className="section-title mt-4">{copy("Rigor tècnic, aplicat al teu dia a dia", "Rigor técnico, aplicado a tu día a día")}</h2>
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
          <p className="section-kicker">{copy("En profunditat", "En profundidad")}</p>
          <h2 className="section-title mt-4">{copy("Plans, protocols i formacions", "Planes, protocolos y formaciones")}</h2>
          <DrawLine className="mt-8 max-w-[18rem]" />
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div className="consultoria-tabs" role="tablist" aria-label={copy("Àrees de consultoria", "Áreas de consultoría")}>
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
          <p className="section-kicker">{copy("Metodologia", "Metodología")}</p>
          <h2 className="section-title mt-4">{copy("Com treballem, fase per fase", "Cómo trabajamos, fase a fase")}</h2>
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
          <h2 className="section-title">{copy("Els nostres serveis de consultoria", "Nuestros servicios de consultoría")}</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ITEMS.map(({ icon: Icon, title, text, featured }, index) => (
            <Reveal key={title} delay={index * 70} className={cn("consultoria-service-card", featured && "consultoria-service-card--featured")}>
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
          <h2 className="section-title mt-6">{copy("Marcs de referència amb què treballem", "Marcos de referencia con los que trabajamos")}</h2>
          <p className="mt-6 leading-8 text-muted-foreground">{copy("Coneixem els requisits que els auditors, els plecs de licitació i les inspeccions demanen a la neteja, i els deixem documentats i preparats per ser revisats.", "Conocemos los requisitos que los auditores, los pliegos de licitación y las inspecciones exigen a la limpieza, y los dejamos documentados y preparados para su revisión.")}</p>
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
          <p className="section-kicker">{copy("Dubtes freqüents", "Dudas frecuentes")}</p>
          <h2 className="section-title mt-4">{copy("Preguntes habituals", "Preguntas habituales")}</h2>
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
          <h2 className="text-3xl font-medium leading-tight md:text-5xl">{copy("Parlem del que necessita la teva empresa", "Hablemos de lo que necesita tu empresa")}</h2>
          <p className="mt-8 text-lg leading-8 opacity-85">{copy("Cada empresa té reptes diferents. Contacta amb nosaltres i t'ajudarem a trobar la solució de consultoria que millor s'adapti a les teves necessitats.", "Cada empresa tiene retos diferentes. Contacta con nosotros y te ayudaremos a encontrar la solución de consultoría que mejor se adapte a tus necesidades.")}</p>
          <Button asChild size="lg" className="consultoria-final-cta mt-12">
            <Link to="/contacte">{copy("Contacta amb nosaltres", "Contacta con nosotros")}<ArrowRight /></Link>
          </Button>
        </Reveal>
      </div>
    </section>
  </>;
}
