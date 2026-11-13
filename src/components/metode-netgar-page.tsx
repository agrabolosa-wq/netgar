import { Link } from "@tanstack/react-router";
import {
  ArrowRight, BookOpenCheck, Check, ChevronDown, ClipboardCheck, Clock3, Download,
  FileCheck2, GraduationCap, Headphones, HeartHandshake, Leaf, RefreshCw,
  Search, ShieldCheck, Sparkles, Users, UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import qualityMeeting from "@/assets/netgar-reunio-calidad.png.asset.json";
import meetingRoomImage from "@/assets/netgar-sala-reunions-oficines.jpg.asset.json";
import iso9001Seal from "@/assets/iso-9001-sgs-transparent.png.asset.json";
import iso9001Ca from "@/assets/netgar-iso-9001-ca.pdf.asset.json";
import iso9001Es from "@/assets/netgar-iso-9001-es.pdf.asset.json";
import { useLanguage } from "@/lib/i18n";

type Copy = { ca: string; es: string };
type Step = {
  title: Copy;
  lead: Copy;
  detail: Copy;
  actions: Copy[];
  outcome: Copy;
};

const STEPS: Step[] = [
  {
    title: { ca: "Escoltem i analitzem", es: "Escuchamos y analizamos" },
    lead: { ca: "Comencem pel problema real, no per una solució estàndard.", es: "Empezamos por el problema real, no por una solución estándar." },
    detail: { ca: "Visitem l’espai, escoltem les prioritats del client i identifiquem usos, riscos, punts crítics, freqüències i requisits documentals.", es: "Visitamos el espacio, escuchamos las prioridades del cliente e identificamos usos, riesgos, puntos críticos, frecuencias y requisitos documentales." },
    actions: [{ ca: "Visita tècnica i presa de dades", es: "Visita técnica y toma de datos" }, { ca: "Detecció de riscos i punts crítics", es: "Detección de riesgos y puntos críticos" }, { ca: "Definició d’objectius mesurables", es: "Definición de objetivos medibles" }],
    outcome: { ca: "Una diagnosi clara abans de prendre decisions.", es: "Un diagnóstico claro antes de tomar decisiones." },
  },
  {
    title: { ca: "Planifiquem", es: "Planificamos" },
    lead: { ca: "Convertim les necessitats en un sistema de treball viable.", es: "Convertimos las necesidades en un sistema de trabajo viable." },
    detail: { ca: "Dimensionem recursos, calendaris, tasques, responsables, materials i protocols perquè el servei sigui eficient, segur i fàcil de seguir.", es: "Dimensionamos recursos, calendarios, tareas, responsables, materiales y protocolos para que el servicio sea eficiente, seguro y fácil de seguir." },
    actions: [{ ca: "Pla de neteja adaptat", es: "Plan de limpieza adaptado" }, { ca: "Protocols i instruccions de treball", es: "Protocolos e instrucciones de trabajo" }, { ca: "Cobertures i plans de contingència", es: "Coberturas y planes de contingencia" }],
    outcome: { ca: "Cada persona sap què ha de fer, com i quan.", es: "Cada persona sabe qué debe hacer, cómo y cuándo." },
  },
  {
    title: { ca: "Executem", es: "Ejecutamos" },
    lead: { ca: "Posem el pla en pràctica amb rigor i criteri tècnic.", es: "Ponemos el plan en práctica con rigor y criterio técnico." },
    detail: { ca: "Formem els equips, implantem els protocols i coordinem el servei amb l’activitat del client per minimitzar interferències.", es: "Formamos a los equipos, implantamos los protocolos y coordinamos el servicio con la actividad del cliente para minimizar interferencias." },
    actions: [{ ca: "Formació específica del centre", es: "Formación específica del centro" }, { ca: "Productes i equips adequats", es: "Productos y equipos adecuados" }, { ca: "Registre de tasques i comunicació", es: "Registro de tareas y comunicación" }],
    outcome: { ca: "Una execució consistent, segura i discreta.", es: "Una ejecución consistente, segura y discreta." },
  },
  {
    title: { ca: "Supervisem", es: "Supervisamos" },
    lead: { ca: "Mesurem la qualitat amb criteris objectius i evidències.", es: "Medimos la calidad con criterios objetivos y evidencias." },
    detail: { ca: "Programem controls anuals segons cada servei, inspeccionem zones i resultats, registrem desviacions i acordem accions correctives.", es: "Programamos controles anuales según cada servicio, inspeccionamos zonas y resultados, registramos desviaciones y acordamos acciones correctivas." },
    actions: [{ ca: "Pla anual de supervisions", es: "Plan anual de supervisiones" }, { ca: "Mostreig i criteris UNE-EN 13549", es: "Muestreo y criterios UNE-EN 13549" }, { ca: "Informes i seguiment d’accions", es: "Informes y seguimiento de acciones" }],
    outcome: { ca: "Qualitat visible, documentada i compartida.", es: "Calidad visible, documentada y compartida." },
  },
  {
    title: { ca: "Millorem", es: "Mejoramos" },
    lead: { ca: "Cada dada i cada incidència ens ajuda a evolucionar.", es: "Cada dato y cada incidencia nos ayuda a evolucionar." },
    detail: { ca: "Revisem resultats, escoltem la percepció del client i ajustem freqüències, procediments, recursos o formació per prevenir recurrències.", es: "Revisamos resultados, escuchamos la percepción del cliente y ajustamos frecuencias, procedimientos, recursos o formación para prevenir recurrencias." },
    actions: [{ ca: "Anàlisi de tendències", es: "Análisis de tendencias" }, { ca: "Revisió amb el client", es: "Revisión con el cliente" }, { ca: "Actualització contínua del servei", es: "Actualización continua del servicio" }],
    outcome: { ca: "Un servei que s’adapta i millora amb el temps.", es: "Un servicio que se adapta y mejora con el tiempo." },
  },
];

const VALUES = [
  { icon: ShieldCheck, title: { ca: "Qualitat", es: "Calidad" }, text: { ca: "Criteris definits, controls i evidències.", es: "Criterios definidos, controles y evidencias." } },
  { icon: HeartHandshake, title: { ca: "Satisfacció", es: "Satisfacción" }, text: { ca: "Decisions centrades en el que necessita el client.", es: "Decisiones centradas en lo que necesita el cliente." } },
  { icon: RefreshCw, title: { ca: "Millora contínua", es: "Mejora continua" }, text: { ca: "Mesurem, corregim i fem evolucionar el servei.", es: "Medimos, corregimos y hacemos evolucionar el servicio." } },
  { icon: Users, title: { ca: "Proximitat", es: "Cercanía" }, text: { ca: "Comunicació directa i resposta àgil.", es: "Comunicación directa y respuesta ágil." } },
];

const SYSTEMS = [
  { icon: Leaf, title: { ca: "Gestió ambiental", es: "Gestión ambiental" }, standard: "ISO 14001", text: { ca: "Adaptem productes, dosificacions, residus i registres als objectius ambientals del centre.", es: "Adaptamos productos, dosificaciones, residuos y registros a los objetivos ambientales del centro." } },
  { icon: ShieldCheck, title: { ca: "Seguretat i salut laboral", es: "Seguridad y salud laboral" }, standard: "ISO 45001 · PRL", text: { ca: "Integrem avaluacions de risc, coordinació d’activitats, equips de protecció i instruccions segures.", es: "Integramos evaluaciones de riesgo, coordinación de actividades, equipos de protección e instrucciones seguras." } },
  { icon: FileCheck2, title: { ca: "Seguretat de la informació", es: "Seguridad de la información" }, standard: "ISO 27001", text: { ca: "Ajustem accessos, confidencialitat i traçabilitat quan el servei opera en entorns sensibles.", es: "Ajustamos accesos, confidencialidad y trazabilidad cuando el servicio opera en entornos sensibles." } },
  { icon: UtensilsCrossed, title: { ca: "Seguretat alimentària", es: "Seguridad alimentaria" }, standard: "IFS · BRCGS · APPCC", text: { ca: "Definim zonificació, prevenció de contaminacions, productes autoritzats i evidències verificables.", es: "Definimos zonificación, prevención de contaminaciones, productos autorizados y evidencias verificables." } },
];

const DETAILS = [
  {
    title: { ca: "Què supervisem?", es: "¿Qué supervisamos?" },
    text: { ca: "L’estat de les superfícies, els punts crítics, el compliment de freqüències, els procediments, els registres i la percepció del client.", es: "El estado de las superficies, los puntos críticos, el cumplimiento de frecuencias, los procedimientos, los registros y la percepción del cliente." },
  },
  {
    title: { ca: "Com ho mesurem?", es: "¿Cómo lo medimos?" },
    text: { ca: "Amb criteris objectius, mostreig planificat, nivells de qualitat acordats i evidències que permeten comparar resultats i detectar tendències.", es: "Con criterios objetivos, muestreo planificado, niveles de calidad acordados y evidencias que permiten comparar resultados y detectar tendencias." },
  },
  {
    title: { ca: "Què passa després?", es: "¿Qué ocurre después?" },
    text: { ca: "Compartim resultats, assignem responsables i terminis, verifiquem les accions correctives i actualitzem el servei quan és necessari.", es: "Compartimos resultados, asignamos responsables y plazos, verificamos las acciones correctivas y actualizamos el servicio cuando es necesario." },
  },
];

export function MetodeNetgarPage() {
  const { lang } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [openDetail, setOpenDetail] = useState(0);
  const tx = (copy: Copy) => copy[lang];
  const step = STEPS[activeStep];

  if (!step) return null;

  return <main className="overflow-hidden">
    <section className="method-hero relative">
      <AmbientDecor variant="c" />
      <div className="home-shell relative z-10 grid items-end gap-12 py-20 md:min-h-[42rem] md:grid-cols-[1.25fr_.75fr] md:py-28">
        <Reveal><p className="section-kicker">Netgar · {lang === "ca" ? "Mètode" : "Método"}</p><h1 className="page-title mt-7 max-w-5xl">{lang === "ca" ? "Resolem la neteja perquè tu puguis centrar-te en el teu negoci." : "Resolvemos la limpieza para que puedas centrarte en tu negocio."}</h1></Reveal>
        <Reveal delay={120}><div className="method-hero-aside"><p>{lang === "ca" ? "Escoltem, planifiquem i controlem cada servei per donar una resposta fiable, fins i tot quan apareix un imprevist." : "Escuchamos, planificamos y controlamos cada servicio para dar una respuesta fiable, incluso cuando aparece un imprevisto."}</p><Button asChild variant="editorial" size="lg" className="mt-8"><Link to="/contacte" hash="sollicitud-visita">{lang === "ca" ? "Explica’ns el teu repte" : "Cuéntanos tu reto"}<ArrowRight /></Link></Button></div></Reveal>
      </div>
    </section>

    <section className="border-y border-border bg-background py-16 md:py-20">
      <div className="home-shell grid gap-px border-l border-t border-border bg-border md:grid-cols-4">
        {VALUES.map(({ icon: Icon, title, text }, index) => <Reveal key={title.ca} delay={index * 70} className="method-value"><Icon/><p className="mt-8 font-display text-xl font-semibold">{tx(title)}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{tx(text)}</p></Reveal>)}
      </div>
    </section>

    <section className="relative bg-surface py-24 md:py-36">
      <AmbientDecor variant="a" />
      <div className="home-shell relative z-10">
        <Reveal><p className="section-kicker">01 · {lang === "ca" ? "El procés" : "El proceso"}</p><h2 className="section-title mt-5 max-w-4xl">{lang === "ca" ? "Cinc passos. Un mateix compromís amb el resultat." : "Cinco pasos. Un mismo compromiso con el resultado."}</h2><DrawLine shape="curve" className="mt-5 max-w-xl" /></Reveal>
        <div className="method-process mt-14 md:mt-20">
          <div className="method-step-tabs" role="tablist" aria-label={lang === "ca" ? "Fases del Mètode Netgar" : "Fases del Método Netgar"}>
            {STEPS.map((item, index) => <Button key={item.title.ca} type="button" variant="ghost" role="tab" aria-selected={activeStep === index} aria-controls="method-step-panel" id={`method-step-${index}`} onClick={() => setActiveStep(index)} className="method-step-tab" data-active={activeStep === index ? "" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{tx(item.title)}</Button>)}
          </div>
          <div id="method-step-panel" role="tabpanel" aria-labelledby={`method-step-${activeStep}`} className="method-step-panel" key={activeStep}>
            <div><p className="section-kicker">{String(activeStep + 1).padStart(2, "0")} / 05</p><h3>{tx(step.title)}</h3><p className="method-step-lead">{tx(step.lead)}</p><p className="mt-5 leading-7 text-muted-foreground">{tx(step.detail)}</p></div>
            <div><p className="text-xs font-bold uppercase text-primary">{lang === "ca" ? "Com ho fem" : "Cómo lo hacemos"}</p><ul className="mt-5 space-y-4">{step.actions.map(action => <li key={action.ca}><Check />{tx(action)}</li>)}</ul><div className="method-outcome"><Sparkles/><p><span>{lang === "ca" ? "Resultat" : "Resultado"}</span>{tx(step.outcome)}</p></div></div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-background py-24 md:py-36">
      <div className="home-shell grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
        <Reveal><div className="method-photo method-photo-tall"><img src={qualityMeeting.url} alt={lang === "ca" ? "Reunió de qualitat de Netgar: una integrant de l'equip presenta els objectius, els procediments i la millora contínua davant d'una pissarra mentre dues companyes treballen amb ordinadors" : "Reunión de calidad de Netgar: una integrante del equipo presenta los objetivos, los procedimientos y la mejora continua ante una pizarra mientras dos compañeras trabajan con ordenadores"} width={1024} height={1536} loading="lazy" style={{ objectPosition: "center 38%" }} /></div></Reveal>
        <Reveal delay={100}><p className="section-kicker">02 · ISO 9001</p><h2 className="section-title mt-5">{lang === "ca" ? "La qualitat no es pressuposa. Es planifica i es demostra." : "La calidad no se presupone. Se planifica y se demuestra."}</h2><p className="mt-7 text-lg leading-8 text-muted-foreground">{lang === "ca" ? "El nostre sistema de gestió certificat segons ISO 9001:2015 converteix la qualitat en una manera de treballar: responsabilitats clares, processos documentats, indicadors, controls, tractament de desviacions i revisió contínua dels resultats." : "Nuestro sistema de gestión certificado según ISO 9001:2015 convierte la calidad en una forma de trabajar: responsabilidades claras, procesos documentados, indicadores, controles, tratamiento de desviaciones y revisión continua de los resultados."}</p><a className="method-iso-mark mt-9" href={lang === "ca" ? iso9001Ca.url : iso9001Es.url} download={lang === "ca" ? "Netgar-ISO-9001-CA.pdf" : "Netgar-ISO-9001-ES.pdf"} target="_blank" rel="noopener noreferrer"><img src={iso9001Seal.url} alt={lang === "ca" ? "Segell oficial ISO 9001 System Certification SGS" : "Sello oficial ISO 9001 System Certification SGS"} width={764} height={745}/><span><small>{lang === "ca" ? "Sistema de gestió certificat" : "Sistema de gestión certificado"}</small><strong>ISO 9001:2015</strong><em><Download aria-hidden="true"/>{lang === "ca" ? "Descarrega el certificat en català" : "Descarga el certificado en castellano"}</em></span></a></Reveal>
      </div>
      <div className="home-shell mt-20 border-t border-border pt-12"><Reveal><p className="section-kicker">{lang === "ca" ? "Requisits que sabem interpretar" : "Requisitos que sabemos interpretar"}</p><h3 className="mt-5 max-w-4xl font-display text-3xl font-semibold leading-tight md:text-4xl">{lang === "ca" ? "La neteja també ha de respondre al sistema de gestió del client." : "La limpieza también debe responder al sistema de gestión del cliente."}</h3><p className="mt-6 max-w-4xl text-lg leading-8 text-muted-foreground">{lang === "ca" ? "Coneixem els requisits que afecten el servei de neteja i els traduïm en plans, protocols, registres i controls coherents amb les auditories de cada organització. El coneixement d’aquests marcs no implica que Netgar estigui certificada en tots ells." : "Conocemos los requisitos que afectan al servicio de limpieza y los traducimos en planes, protocolos, registros y controles coherentes con las auditorías de cada organización. El conocimiento de estos marcos no implica que Netgar esté certificada en todos ellos."}</p></Reveal><div className="method-systems-grid mt-12">{SYSTEMS.map(({ icon: Icon, title, standard, text }, index) => <Reveal key={title.ca} delay={index * 70} className="method-system"><div className="method-system-top"><span className="method-system-icon"><Icon aria-hidden="true"/></span><small>{standard}</small></div><h4>{tx(title)}</h4><p>{tx(text)}</p><span className="method-system-result"><Check aria-hidden="true"/>{lang === "ca" ? "Aplicació al servei de neteja" : "Aplicación al servicio de limpieza"}</span></Reveal>)}</div></div>
    </section>

    <section className="method-supervision py-24 md:py-36">
      <div className="home-shell grid gap-14 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
        <Reveal><p className="section-kicker">03 · {lang === "ca" ? "Supervisions" : "Supervisiones"}</p><h2 className="section-title mt-5">{lang === "ca" ? "Mesurar per saber. Saber per millorar." : "Medir para saber. Saber para mejorar."}</h2><p className="mt-7 text-lg leading-8 text-muted-foreground">{lang === "ca" ? "Dissenyem plans anuals de supervisió adaptats a les necessitats, riscos i dimensions de cada centre." : "Diseñamos planes anuales de supervisión adaptados a las necesidades, riesgos y dimensiones de cada centro."}</p><div className="method-standard mt-10"><BookOpenCheck/><div><strong>UNE-EN 13549</strong><p>{lang === "ca" ? "L’apliquem com a referència tècnica del sistema d’inspecció i mesurament de la qualitat de la neteja." : "La aplicamos como referencia técnica del sistema de inspección y medición de la calidad de la limpieza."}</p></div></div></Reveal>
        <div>{DETAILS.map((detail, index) => { const open = openDetail === index; return <div className="method-detail" key={detail.title.ca}><Button variant="ghost" type="button" className="method-detail-trigger" aria-expanded={open} aria-controls={`supervision-${index}`} onClick={() => setOpenDetail(open ? -1 : index)}><span><small>{String(index + 1).padStart(2, "0")}</small>{tx(detail.title)}</span><ChevronDown className={open ? "rotate-180" : ""}/></Button><div id={`supervision-${index}`} className="method-detail-panel" data-open={open ? "" : undefined}><p>{tx(detail.text)}</p></div></div> })}</div>
      </div>
    </section>

    <section className="bg-surface py-24 md:py-36">
      <div className="home-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal><p className="section-kicker">04 · {lang === "ca" ? "Continuïtat i resposta" : "Continuidad y respuesta"}</p><h2 className="section-title mt-5">{lang === "ca" ? "Que hi hagi un canvi no vol dir que el servei hagi de canviar." : "Que haya un cambio no significa que el servicio tenga que cambiar."}</h2><p className="mt-7 text-lg leading-8 text-muted-foreground">{lang === "ca" ? "Estandarditzem processos i formem el personal en el Mètode Netgar perquè una substitució o un imprevist no afecti l’experiència del client. Els protocols, les instruccions i la informació crítica no depenen d’una sola persona." : "Estandarizamos procesos y formamos al personal en el Método Netgar para que una sustitución o un imprevisto no afecte a la experiencia del cliente. Los protocolos, las instrucciones y la información crítica no dependen de una sola persona."}</p><div className="method-response-grid mt-10"><div><GraduationCap/><strong>{lang === "ca" ? "Mètode compartit" : "Método compartido"}</strong><p>{lang === "ca" ? "Equips formats i instruccions accessibles." : "Equipos formados e instrucciones accesibles."}</p></div><div><Clock3/><strong>{lang === "ca" ? "Resposta immediata" : "Respuesta inmediata"}</strong><p>{lang === "ca" ? "Atenció àgil davant incidències i urgències." : "Atención ágil ante incidencias y urgencias."}</p></div><div><Headphones/><strong>{lang === "ca" ? "Seguiment proper" : "Seguimiento cercano"}</strong><p>{lang === "ca" ? "Comunicació directa fins al tancament." : "Comunicación directa hasta el cierre."}</p></div></div></Reveal>
        <Reveal delay={100}><div className="method-photo"><img src={meetingRoomImage.url} alt={lang === "ca" ? "Sala de reunions de Netgar amb taula blanca, cadires, persianes baixades i un mobiliari impecable" : "Sala de reuniones de Netgar con mesa blanca, sillas, persianas bajadas y un mobiliario impecable"} width={1920} height={1280} loading="lazy" style={{ objectPosition: "center 55%" }} /></div></Reveal>
      </div>
    </section>

    <section className="bg-background py-24 md:py-36">
      <div className="home-shell"><Reveal><p className="section-kicker">05 · {lang === "ca" ? "Un mètode connectat" : "Un método conectado"}</p><h2 className="section-title mt-5 max-w-4xl">{lang === "ca" ? "Del criteri tècnic a la realitat de cada espai." : "Del criterio técnico a la realidad de cada espacio."}</h2></Reveal><div className="method-links mt-14">
        <Link to="/solucions"><Search/><span><small>01</small><strong>{lang === "ca" ? "Solucions" : "Soluciones"}</strong><p>{lang === "ca" ? "Serveis adaptats a cada sector i necessitat." : "Servicios adaptados a cada sector y necesidad."}</p></span><ArrowRight/></Link>
        <Link to="/consultoria"><ClipboardCheck/><span><small>02</small><strong>{lang === "ca" ? "Consultoria" : "Consultoría"}</strong><p>{lang === "ca" ? "Plans, protocols, formació i suport en auditories." : "Planes, protocolos, formación y apoyo en auditorías."}</p></span><ArrowRight/></Link>
        <Link to="/sostenibilitat"><Leaf/><span><small>03</small><strong>{lang === "ca" ? "Sostenibilitat" : "Sostenibilidad"}</strong><p>{lang === "ca" ? "El compromís ambiental integrat en el servei." : "El compromiso ambiental integrado en el servicio."}</p></span><ArrowRight/></Link>
        <Link to="/qui-som"><Users/><span><small>04</small><strong>{lang === "ca" ? "L’equip" : "El equipo"}</strong><p>{lang === "ca" ? "Les persones que fan possible el mètode." : "Las personas que hacen posible el método."}</p></span><ArrowRight/></Link>
      </div></div>
    </section>

    <section className="method-final py-16 md:py-20"><div className="home-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="section-kicker">{lang === "ca" ? "Parlem del teu servei" : "Hablemos de tu servicio"}</p><h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">{lang === "ca" ? "Quin problema de neteja necessites resoldre?" : "¿Qué problema de limpieza necesitas resolver?"}</h2></div><Button asChild size="lg" variant="editorial"><Link to="/contacte" hash="sollicitud-visita">{lang === "ca" ? "Sol·licita una visita" : "Solicita una visita"}<ArrowRight/></Link></Button></div></section>
  </main>;
}