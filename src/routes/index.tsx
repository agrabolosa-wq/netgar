import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Leaf, Newspaper, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import heroImage from "@/assets/home-office-clean.jpg";
import technicalImage from "@/assets/home-technical-clean.jpg";
import publicImage from "@/assets/home-public-clean.jpg";
const teamImage = "/media/real/netgar-30-anys-equip.jpg";
const teamJoinImage = "/media/real/netgar-equip-logo.jpg";
import solutionsImage from "@/assets/netgar-lab-mujer-lis.jpg";
import sustainabilityImage from "@/assets/netgar-sustainability-hero-new.jpg.asset.json";
import methodImage from "@/assets/netgar-method-quality.jpg";


export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Netgar | Neteja professional per a empreses" },
      { name: "description", content: "Neteja professional per a empreses amb qualitat certificada, seguiment i resposta a Girona." },
      { property: "og:title", content: "Netgar | Espais cuidats, empreses tranquil·les" },
      { property: "og:description", content: "Neteja professional planificada, supervisada i adaptada a cada empresa." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://netgar.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/" }],
  }),
  component: HomePage,
});

const SLIDES = [
  { image: heroImage, ca: "Oficines i espais corporatius", es: "Oficinas y espacios corporativos" },
  { image: technicalImage, ca: "Entorns tècnics i d'alta exigència", es: "Entornos técnicos y de alta exigencia" },
  { image: publicImage, ca: "Equipaments i espais d'ús públic", es: "Equipamientos y espacios de uso público" },
];

function ImageSequence({ ca }: { ca: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % SLIDES.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  const move = (direction: number) => setActive((value) => (value + direction + SLIDES.length) % SLIDES.length);

  return <section className="home-sequence" aria-roledescription={ca ? "carrusel" : "carrusel"} aria-label={ca ? "Espais que cuidem" : "Espacios que cuidamos"}>
    <div className="home-sequence-visual" aria-live="polite">
      {SLIDES.map((slide, index) => <img
        key={slide.image}
        src={slide.image}
        alt={index === active ? (ca ? slide.ca : slide.es) : ""}
        width={1536}
        height={864}
        loading={index === 0 ? "eager" : "lazy"}
        className={index === active ? "is-active" : ""}
        aria-hidden={index !== active}
      />)}
      <div className="home-sequence-caption">
        <span>{String(active + 1).padStart(2, "0")} / 03</span>
        <p>{ca ? SLIDES[active]?.ca : SLIDES[active]?.es}</p>
      </div>
      <div className="home-sequence-controls">
        <Button variant="ghost" size="icon" onClick={() => move(-1)} aria-label={ca ? "Imatge anterior" : "Imagen anterior"}><ChevronLeft /></Button>
        <Button variant="ghost" size="icon" onClick={() => move(1)} aria-label={ca ? "Imatge següent" : "Imagen siguiente"}><ChevronRight /></Button>
      </div>
    </div>
  </section>;
}

function EditorialLink({ to, hash, children, ca }: { to: "/qui-som" | "/solucions" | "/consultoria" | "/sostenibilitat" | "/metode-netgar" | "/actualitat" | "/contacte"; hash?: string; children: React.ReactNode; ca: boolean }) {
  const label = ca ? "Obrir pàgina" : "Abrir página";
  const content = <>{children}<ArrowUpRight aria-label={label} /></>;
  if (hash) return <Link to={to} hash={hash} className="home-text-link group">{content}</Link>;
  return <Link to={to} className="home-text-link group">{content}</Link>;
}

function HomePage() {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  const sectorLinks: ReadonlyArray<readonly [string, string]> = ca
    ? [["Indústries", "industries"], ["Oficines", "oficines"], ["Establiments comercials", "establiments"], ["Equipaments públics", "equipaments-publics"]]
    : [["Industrias", "industries"], ["Oficinas", "oficines"], ["Establecimientos comerciales", "establiments"], ["Equipamientos públicos", "equipaments-publics"]];
  const technicalLinks: ReadonlyArray<readonly [string, string]> = ca
    ? [["Sales blanques", "sales-blanques"], ["Plaques solars", "plaques-solars"], ["Vidres i treballs en altura", "treballs-altura"], ["Espais confinats", "espais-confinats"], ["Maquinària especialitzada", "maquinaria"]]
    : [["Salas blancas", "sales-blanques"], ["Placas solares", "plaques-solars"], ["Cristales y trabajos en altura", "treballs-altura"], ["Espacios confinados", "espais-confinats"], ["Maquinaria especializada", "maquinaria"]];

  const consultingLinks: ReadonlyArray<string> = ca
    ? ["Plans de neteja", "Protocols de treball", "Formació d'equips", "Licitacions i auditories"]
    : ["Planes de limpieza", "Protocolos de trabajo", "Formación de equipos", "Licitaciones y auditorías"];

  return <div className="home-redesign">
    <section className="home-opening">
      <img src={heroImage} alt={ca ? "Recepció corporativa lluminosa, neta i integrada amb vegetació" : "Recepción corporativa luminosa, limpia e integrada con vegetación"} width={1536} height={864} fetchPriority="high" />
      <div className="home-opening-wash" />
      <div className="home-shell home-opening-content">
        <p className="section-kicker">Netgar · {ca ? "Neteja professional per a empreses" : "Limpieza profesional para empresas"}</p>
        <h1>{ca ? <>Espais cuidats.<br/><span>Empreses tranquil·les.</span></> : <>Espacios cuidados.<br/><span>Empresas tranquilas.</span></>}</h1>
        <p className="home-opening-lead">{ca ? "Planifiquem, executem i supervisem cada servei perquè la neteja deixi de ser una preocupació." : "Planificamos, ejecutamos y supervisamos cada servicio para que la limpieza deje de ser una preocupación."}</p>
        <div className="home-opening-actions">
          <Button asChild variant="editorial" size="lg"><Link to="/contacte" hash="sollicitud-visita">{ca ? "Sol·licita una visita" : "Solicita una visita"}<ArrowRight /></Link></Button>
          <EditorialLink to="/metode-netgar" ca={ca}>{ca ? "Descobreix com treballem" : "Descubre cómo trabajamos"}</EditorialLink>
        </div>
        <Button variant="ghost" size="icon" aria-label={ca ? "Veure els espais" : "Ver los espacios"} onClick={() => document.querySelector(".home-sequence")?.scrollIntoView({ behavior: "smooth" })} className="home-opening-scroll"><ArrowDown /></Button>
      </div>
    </section>

    <ImageSequence ca={ca} />

    <section className="home-intro-band">
      <div className="home-shell grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-4"><p className="section-kicker">{ca ? "Una visió completa" : "Una visión completa"}</p><DrawLine shape="curve" /></Reveal>
        <Reveal delay={100} className="md:col-span-7 md:col-start-6"><h2 className="section-title">{ca ? "Tot el que necessita un espai per funcionar bé, sota una mateixa mirada." : "Todo lo que necesita un espacio para funcionar bien, bajo una misma mirada."}</h2></Reveal>
      </div>
    </section>

    <section className="home-editorial-band home-team-band">
      <AmbientDecor />
      <div className="home-shell home-band-grid relative z-10">
        <Reveal className="home-band-copy"><span className="home-band-number">01</span><p className="section-kicker">{ca ? "L'equip" : "El equipo"}</p><h2>{ca ? "Persones que coneixen cada servei." : "Personas que conocen cada servicio."}</h2><p>{ca ? "Som una empresa familiar amb tres dècades d'ofici i un equip estable que coordina, acompanya i respon amb proximitat." : "Somos una empresa familiar con tres décadas de oficio y un equipo estable que coordina, acompaña y responde con proximidad."}</p><EditorialLink to="/qui-som" ca={ca}>{ca ? "Coneix l'equip i la nostra història" : "Conoce al equipo y nuestra historia"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-band-media"><img src={teamImage} alt={ca ? "L'equip complet de Netgar, amb les mans enlaire, en una trobada a l'aire lliure per celebrar els 30 anys de l'empresa" : "El equipo completo de Netgar, con las manos en alto, en un encuentro al aire libre para celebrar los 30 años de la empresa"} width={1600} height={1067} loading="lazy" /></Reveal>
      </div>
    </section>

    <section className="home-solutions-band">
      <div className="home-shell">
        <Reveal className="home-solutions-heading"><div><span className="home-band-number">02</span><p className="section-kicker">{ca ? "Solucions" : "Soluciones"}</p></div><h2>{ca ? "La resposta adequada per a cada entorn." : "La respuesta adecuada para cada entorno."}</h2><p>{ca ? "No apliquem fórmules genèriques. Estudiem l'espai, els riscos i els estàndards del client per definir una solució realista i controlable." : "No aplicamos fórmulas genéricas. Estudiamos el espacio, los riesgos y los estándares del cliente para definir una solución realista y controlable."}</p></Reveal>
        <Reveal className="home-solutions-image"><img src={solutionsImage} alt={ca ? "Entorn tècnic net i controlat" : "Entorno técnico limpio y controlado"} width={1600} height={1056} loading="lazy" /></Reveal>
        <div className="home-solutions-columns">
          <Reveal><div className="home-solution-column"><span>01</span><h3>{ca ? "Sectors" : "Sectores"}</h3><p>{ca ? "Solucions adaptades al ritme i a les exigències de cada activitat." : "Soluciones adaptadas al ritmo y a las exigencias de cada actividad."}</p><nav aria-label={ca ? "Sectors" : "Sectores"}>{sectorLinks.map(([label, hash]) => <Link key={hash} to="/solucions" hash={hash}>{label}<ArrowRight /></Link>)}</nav></div></Reveal>
          <Reveal delay={80}><div className="home-solution-column"><span>02</span><h3>{ca ? "Serveis tècnics" : "Servicios técnicos"}</h3><p>{ca ? "Intervencions especialitzades per als espais que requereixen més control." : "Intervenciones especializadas para los espacios que requieren mayor control."}</p><nav aria-label={ca ? "Serveis tècnics" : "Servicios técnicos"}>{technicalLinks.map(([label, hash]) => <Link key={hash} to="/solucions" hash={hash}>{label}<ArrowRight /></Link>)}</nav></div></Reveal>
          <Reveal delay={160}><div className="home-solution-column home-solution-consulting"><span>03</span><h3>{ca ? "Consultoria" : "Consultoría"}</h3><p>{ca ? "Criteri tècnic per preparar licitacions, auditories i inspeccions amb garanties." : "Criterio técnico para preparar licitaciones, auditorías e inspecciones con garantías."}</p><nav aria-label={ca ? "Consultoria" : "Consultoría"}>{consultingLinks.map((label) => <Link key={label} to="/consultoria">{label}<ArrowRight /></Link>)}</nav></div></Reveal>
        </div>
        <div className="mt-12"><EditorialLink to="/solucions" ca={ca}>{ca ? "Veure totes les solucions" : "Ver todas las soluciones"}</EditorialLink></div>
      </div>
    </section>

    <section className="home-editorial-band home-sustainability-band">
      <div className="home-shell home-band-grid home-band-grid-reverse">
        <Reveal className="home-band-copy"><span className="home-band-number">03</span><p className="section-kicker">{ca ? "Sostenibilitat" : "Sostenibilidad"}</p><Leaf aria-hidden="true" className="home-band-icon"/><h2>{ca ? "La mateixa exigència, amb menys impacte." : "La misma exigencia, con menos impacto."}</h2><p>{ca ? "La certificació ISO 14001 orienta una gestió ambiental mesurable: productes responsables, dosificació, residus, rutes i formació." : "La certificación ISO 14001 orienta una gestión ambiental medible: productos responsables, dosificación, residuos, rutas y formación."}</p><EditorialLink to="/sostenibilitat" ca={ca}>{ca ? "Coneix el compromís ambiental" : "Conoce el compromiso ambiental"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-band-media"><img src={sustainabilityImage.url} alt={ca ? "Espai professional amb productes de neteja sostenibles, vegetació i llum natural" : "Espacio profesional con productos de limpieza sostenibles, vegetación y luz natural"} width={1024} height={1280} loading="lazy" /></Reveal>
      </div>
    </section>

    <section className="home-method-band">
      <div className="home-shell grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5"><span className="home-band-number">04</span><p className="section-kicker">{ca ? "Mètode Netgar" : "Método Netgar"}</p><ShieldCheck aria-hidden="true" className="home-band-icon"/><h2>{ca ? "Escoltar. Planificar. Resoldre." : "Escuchar. Planificar. Resolver."}</h2><p>{ca ? "Un sistema de treball certificat amb ISO 9001 que estandarditza els processos, supervisa els resultats i respon davant qualsevol incidència." : "Un sistema de trabajo certificado con ISO 9001 que estandariza los procesos, supervisa los resultados y responde ante cualquier incidencia."}</p><EditorialLink to="/metode-netgar" ca={ca}>{ca ? "Descobreix el nostre mètode" : "Descubre nuestro método"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-method-media lg:col-span-6 lg:col-start-7"><img src={methodImage} alt={ca ? "Control de qualitat aplicat al servei de neteja" : "Control de calidad aplicado al servicio de limpieza"} width={1536} height={1024} loading="lazy"/><ol>{(ca ? ["Escoltem", "Planifiquem", "Executem", "Supervisem", "Millorem"] : ["Escuchamos", "Planificamos", "Ejecutamos", "Supervisamos", "Mejoramos"]).map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></Reveal>
      </div>
    </section>

    <section className="home-news-band">
      <div className="home-shell grid gap-12 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-7"><span className="home-band-number">05</span><p className="section-kicker">{ca ? "Actualitat" : "Actualidad"}</p><Newspaper aria-hidden="true" className="home-band-icon"/><h2>{ca ? "Coneixement que ajuda a cuidar millor cada espai." : "Conocimiento que ayuda a cuidar mejor cada espacio."}</h2></Reveal>
        <Reveal delay={100} className="md:col-span-4 md:col-start-9"><p>{ca ? "Criteri tècnic, novetats de l'empresa i continguts sobre qualitat, sostenibilitat i neteja professional." : "Criterio técnico, novedades de la empresa y contenidos sobre calidad, sostenibilidad y limpieza profesional."}</p><EditorialLink to="/actualitat" ca={ca}>{ca ? "Ves a Actualitat" : "Ir a Actualidad"}</EditorialLink></Reveal>
      </div>
    </section>

    <section className="home-contact-band">
      <AmbientDecor variant="c" />
      <div className="home-shell relative z-10">
        <div className="home-contact-closing">
          <Reveal className="home-contact-closing-media">
            <img src={teamJoinImage} alt={ca ? "Logotip de Netgar en relleu a la paret de les oficines de la seu" : "Logotipo de Netgar en relieve en la pared de las oficinas de la sede"} width={1600} height={1200} loading="lazy" />
          </Reveal>
          <Reveal delay={100} className="home-contact-closing-copy">
            <span className="home-band-number">06</span>
            <p className="section-kicker">{ca ? "Contacte" : "Contacto"}</p>
            <h2>{ca ? "T’escoltem." : "Te escuchamos."}</h2>
            <p className="home-contact-closing-lead">{ca ? "Necessites un servei de neteja o vols formar part d’un equip que valora l’ofici?" : "¿Necesitas un servicio de limpieza o quieres formar parte de un equipo que valora el oficio?"}</p>
            <div className="home-contact-closing-actions">
              <Button asChild variant="editorial" size="lg"><Link to="/contacte" hash="sollicitud-visita">{ca ? "Sol·licita una visita" : "Solicita una visita"}<ArrowRight /></Link></Button>
              <EditorialLink to="/contacte" hash="uneix-te" ca={ca}>{ca ? "Treballa amb nosaltres" : "Trabaja con nosotros"}</EditorialLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  </div>;
}