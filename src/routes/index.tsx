import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { AmbientDecor } from "@/components/ambient-decor";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
const heroImage = "/media/netgar-portada-recepcio.jpg";
const officeImage = "https://images.pexels.com/photos/7141029/pexels-photo-7141029.jpeg?auto=compress&cs=tinysrgb&w=1600";
const technicalImage = "/media/real/netgar-passadis-net.jpg";
const publicImage = "https://images.pexels.com/photos/6345058/pexels-photo-6345058.jpeg?auto=compress&cs=tinysrgb&w=1600";
const teamImage = "/media/real/netgar-30-anys-equip.jpg";
const teamJoinImage = "/media/real/netgar-equip-logo.jpg";
const solutionsImage = "/media/real/netgar-vidres-aparador.jpg";
const sustainabilityImage = { url: "/media/real/netgar-flota-electric.jpg" };
const methodImage = "/media/netgar-reunio-calidad.jpg";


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

const PX = (id: string) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
const HOME_SERVICES = [
  { group: "espais", to: "/sectors/industries", img: "/media/real/netgar-altura-brac-ploma.jpg", ca: "Indústria", es: "Industria", dca: "Naus, línies de producció i magatzems, sense aturar l'activitat.", des: "Naves, líneas de producción y almacenes, sin detener la actividad." },
  { group: "espais", to: "/sectors/oficines", img: PX("2505120"), ca: "Oficines", es: "Oficinas", dca: "Espais de treball, recepcions i zones comunes, nets abans que arribi l'equip.", des: "Espacios de trabajo, recepciones y zonas comunes, limpios antes de que llegue el equipo." },
  { group: "espais", to: "/sectors/establiments", img: "/media/real/netgar-vidres-aparador.jpg", ca: "Comerços i alimentació", es: "Comercios y alimentación", dca: "Botigues, obradors i espais amb control higiènic.", des: "Tiendas, obradores y espacios con control higiénico." },
  { group: "espais", to: "/sectors/equipaments-publics", img: PX("10036827"), ca: "Equipaments públics", es: "Equipamientos públicos", dca: "Escoles, centres cívics i instal·lacions municipals.", des: "Escuelas, centros cívicos e instalaciones municipales." },
  { group: "tecnics", to: "/serveis/sales-blanques", img: "/media/real/netgar-sala-blanca-vidres.jpg", ca: "Sales blanques", es: "Salas blancas", dca: "Entorns controlats amb protocol, analítiques i traçabilitat.", des: "Entornos controlados con protocolo, analíticas y trazabilidad." },
  { group: "tecnics", to: "/serveis/plaques-solars", img: "/media/real/netgar-plaques-terrat.jpg", ca: "Plaques solars", es: "Placas solares", dca: "Neteja que recupera el rendiment dels panells.", des: "Limpieza que recupera el rendimiento de los paneles." },
  { group: "tecnics", to: "/serveis/treballs-altura", img: "/media/real/netgar-altura-facana-vidre.jpg", ca: "Vidres i treballs en altura", es: "Cristales y trabajos en altura", dca: "Façanes, vidres i murs cortina amb grues i plataformes.", des: "Fachadas, cristales y muros cortina con grúas y plataformas." },
  { group: "tecnics", to: "/serveis/espais-confinats", img: PX("5532836"), ca: "Espais confinats", es: "Espacios confinados", dca: "Dipòsits, sitges i arquetes amb personal format i recurs preventiu.", des: "Depósitos, silos y arquetas con personal formado y recurso preventivo." },
  { group: "tecnics", to: "/serveis/maquinaria", img: "/media/real/netgar-maquinaria-fregadora.jpg", ca: "Maquinària especialitzada", es: "Maquinaria especializada", dca: "Fregadores, també autònomes, per a grans superfícies.", des: "Fregadoras, también autónomas, para grandes superficies." },
  { group: "tecnics", to: "/serveis/garatges", img: "/media/real/netgar-garatge-soterrani.jpg", ca: "Garatges i soterranis", es: "Garajes y sótanos", dca: "Aparcaments nets sense tancar l'accés als usuaris.", des: "Aparcamientos limpios sin cerrar el acceso a los usuarios." },
  { group: "consultoria", to: "/consultoria", img: "/media/real/netgar-sala-reunions.jpg", ca: "Consultoria de neteja", es: "Consultoría de limpieza", dca: "Plans, protocols, formació i validació de processos per preparar auditories IFS, BRC o licitacions.", des: "Planes, protocolos, formación y validación de procesos para preparar auditorías IFS, BRC o licitaciones." },
] as const;

function ServicesExplorer({ ca }: { ca: boolean }) {
  const [active, setActive] = useState(0);
  const current = HOME_SERVICES[active];
  const groups = [
    { id: "espais", label: ca ? "Per a cada espai" : "Para cada espacio" },
    { id: "tecnics", label: ca ? "Serveis tècnics" : "Servicios técnicos" },
    { id: "consultoria", label: ca ? "Consultoria" : "Consultoría" },
  ] as const;
  return <div className="services-explorer mt-14">
    <div className="services-explorer-list">
      {groups.map((g) => <div key={g.id} className="services-explorer-group">
        <p className="services-explorer-label">{g.label}</p>
        <ul>
          {HOME_SERVICES.map((item, i) => item.group !== g.id ? null : <li key={item.to}>
            <Link to={item.to} className={i === active ? "is-active" : ""} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span>{ca ? item.ca : item.es}</span>
              <ArrowRight aria-hidden="true" />
              <small>{ca ? item.dca : item.des}</small>
            </Link>
          </li>)}
        </ul>
      </div>)}
    </div>
    <div className="services-explorer-panel" aria-hidden="true">
      <div className="services-explorer-media">
        {HOME_SERVICES.map((item, i) => <img key={item.to} src={item.img} alt="" loading={i === 0 ? "eager" : "lazy"} className={i === active ? "is-active" : ""} />)}
      </div>
      <div className="services-explorer-caption">
        <p className="font-display text-2xl font-medium">{ca ? current.ca : current.es}</p>
        <p className="mt-2 text-muted-foreground">{ca ? current.dca : current.des}</p>
      </div>
    </div>
  </div>;
}

const SLIDES = [
  { image: officeImage, ca: "Oficines i espais corporatius", es: "Oficinas y espacios corporativos" },
  { image: technicalImage, ca: "Entorns tècnics i d'alta exigència", es: "Entornos técnicos y de alta exigencia" },
  { image: publicImage, ca: "Equipaments i espais d'ús públic", es: "Equipamientos y espacios de uso público" },
];

function ImageSequence({ ca }: { ca: boolean }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % SLIDES.length), 8000);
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
    ? [["Sales blanques", "sales-blanques"], ["Plaques solars", "plaques-solars"], ["Vidres i treballs en altura", "treballs-altura"], ["Espais confinats", "espais-confinats"], ["Maquinària especialitzada", "maquinaria"], ["Garatges i soterranis", "garatges"]]
    : [["Salas blancas", "sales-blanques"], ["Placas solares", "plaques-solars"], ["Cristales y trabajos en altura", "treballs-altura"], ["Espacios confinados", "espais-confinats"], ["Maquinaria especializada", "maquinaria"], ["Garajes y sótanos", "garatges"]];

  const consultingLinks: ReadonlyArray<string> = ca
    ? ["Plans de neteja", "Protocols de treball", "Formació d'equips", "Licitacions i auditories"]
    : ["Planes de limpieza", "Protocolos de trabajo", "Formación de equipos", "Licitaciones y auditorías"];

  return <div className="home-redesign">
    <section className="service-hero-integrated home-hero-integrated">
      <div className="service-hero-integrated-media" style={{ aspectRatio: "16 / 9" }}>
        <img src={heroImage} alt={ca ? "Recepció blanca amb llum càlida, amb grans finestrals i plantes" : "Recepción blanca con luz cálida, con grandes ventanales y plantas"} width={1536} height={864} fetchPriority="high" />
      </div>
      <div className="home-shell service-hero-integrated-inner">
        <Reveal className="max-w-xl">
          <p className="section-kicker">Netgar · {ca ? "Neteja professional per a empreses" : "Limpieza profesional para empresas"}</p>
          <h1 className="page-title home-hero-title mt-6"><span>{ca ? "Espais cuidats." : "Espacios cuidados."}</span>{" "}<span>{ca ? "Empreses tranquil·les." : "Empresas tranquilas."}</span></h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground">{ca ? "Planifiquem, executem i supervisem cada servei perquè la neteja deixi de ser una preocupació. A Olot i Girona, des de 1996." : "Planificamos, ejecutamos y supervisamos cada servicio para que la limpieza deje de ser una preocupación. En Olot y Girona, desde 1996."}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button asChild variant="editorial" size="lg"><Link to="/contacte" hash="sollicitud-visita">{ca ? "Sol·licita una visita" : "Solicita una visita"}<ArrowRight /></Link></Button>
            <EditorialLink to="/metode-netgar" ca={ca}>{ca ? "Descobreix com treballem" : "Descubre cómo trabajamos"}</EditorialLink>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="home-shell">
      <div className="altura-highlights home-trust">
        {(ca
          ? [["30 anys", "Empresa familiar d'Olot, des de 1996."], ["ISO 9001", "Qualitat certificada per SGS."], ["ISO 14001", "Gestió ambiental certificada."], ["Neteja verificada", "Anàlisis microbiològiques als punts crítics."]]
          : [["30 años", "Empresa familiar de Olot, desde 1996."], ["ISO 9001", "Calidad certificada por SGS."], ["ISO 14001", "Gestión ambiental certificada."], ["Limpieza verificada", "Análisis microbiológicos en los puntos críticos."]]
        ).map(([v, l]) => <div key={v} className="altura-highlight"><p className="font-display text-xl font-semibold text-primary">{v}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{l}</p></div>)}
      </div>
    </section>

    <section className="home-editorial-band home-team-band">
      <AmbientDecor />
      <div className="home-shell home-band-grid relative z-10">
        <Reveal className="home-band-copy"><span className="home-band-number">01</span><p className="section-kicker">{ca ? "L'equip" : "El equipo"}</p><h2>{ca ? "Persones que coneixen cada servei." : "Personas que conocen cada servicio."}</h2><p>{ca ? "Som una empresa familiar amb tres dècades d'ofici i un equip estable que coordina, acompanya i respon amb proximitat." : "Somos una empresa familiar con tres décadas de oficio y un equipo estable que coordina, acompaña y responde con proximidad."}</p><EditorialLink to="/qui-som" ca={ca}>{ca ? "Coneix l'equip i la nostra història" : "Conoce al equipo y nuestra historia"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-band-media"><img src={teamImage} alt={ca ? "L'equip complet de Netgar, amb les mans enlaire, en una trobada a l'aire lliure per celebrar els 30 anys de l'empresa" : "El equipo completo de Netgar, con las manos en alto, en un encuentro al aire libre para celebrar los 30 años de la empresa"} width={1600} height={1067} loading="lazy" /></Reveal>
      </div>
    </section>

    <section className="home-services-list py-20 md:py-28">
      <div className="home-shell">
        <Reveal><p className="section-kicker">{ca ? "Solucions" : "Soluciones"}</p><h2 className="section-title mt-5 max-w-4xl">{ca ? "Tot el que necessita un espai per funcionar bé." : "Todo lo que necesita un espacio para funcionar bien."}</h2></Reveal>
        <ServicesExplorer ca={ca} />
        <div className="mt-12"><EditorialLink to="/solucions" ca={ca}>{ca ? "Veure totes les solucions" : "Ver todas las soluciones"}</EditorialLink></div>
      </div>
    </section>

    <section className="home-method-band">
      <div className="home-shell grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5"><span className="home-band-number">03</span><p className="section-kicker">{ca ? "Mètode Netgar" : "Método Netgar"}</p><h2>{ca ? "Un mètode de treball que es pot comprovar." : "Un método de trabajo que se puede comprobar."}</h2><p>{ca ? "Un sistema de treball certificat amb ISO 9001 que estandarditza els processos, supervisa els resultats i respon davant qualsevol incidència." : "Un sistema de trabajo certificado con ISO 9001 que estandariza los procesos, supervisa los resultados y responde ante cualquier incidencia."}</p><EditorialLink to="/metode-netgar" ca={ca}>{ca ? "Descobreix el nostre mètode" : "Descubre nuestro método"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-method-media lg:col-span-6 lg:col-start-7"><img src={methodImage} alt={ca ? "Control de qualitat aplicat al servei de neteja" : "Control de calidad aplicado al servicio de limpieza"} width={1536} height={1024} loading="lazy"/><ol>{(ca ? ["Escoltem", "Planifiquem", "Executem", "Supervisem", "Millorem"] : ["Escuchamos", "Planificamos", "Ejecutamos", "Supervisamos", "Mejoramos"]).map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol></Reveal>
      </div>
    </section>

    <section className="home-editorial-band home-sustainability-band">
      <div className="home-shell home-band-grid home-band-grid-reverse">
        <Reveal className="home-band-copy"><span className="home-band-number">02</span><p className="section-kicker">{ca ? "Sostenibilitat" : "Sostenibilidad"}</p><h2>{ca ? "La mateixa exigència, amb menys impacte." : "La misma exigencia, con menos impacto."}</h2><p>{ca ? "La certificació ISO 14001 orienta una gestió ambiental mesurable: productes responsables, dosificació, residus, rutes i formació." : "La certificación ISO 14001 orienta una gestión ambiental medible: productos responsables, dosificación, residuos, rutas y formación."}</p><EditorialLink to="/sostenibilitat" ca={ca}>{ca ? "Coneix el compromís ambiental" : "Conoce el compromiso ambiental"}</EditorialLink></Reveal>
        <Reveal delay={100} className="home-band-media"><img src={sustainabilityImage.url} alt={ca ? "Espai professional amb productes de neteja sostenibles, vegetació i llum natural" : "Espacio profesional con productos de limpieza sostenibles, vegetación y luz natural"} width={1024} height={1280} loading="lazy" /></Reveal>
      </div>
    </section>

    <section className="home-news-band">
      <div className="home-shell home-news-grid">
        <Reveal className="home-band-copy home-news-copy"><span className="home-band-number">04</span><p className="section-kicker">{ca ? "Actualitat" : "Actualidad"}</p><h2>{ca ? "Coneixement que ajuda a cuidar millor cada espai." : "Conocimiento que ayuda a cuidar mejor cada espacio."}</h2><p>{ca ? "Criteri tècnic, novetats de l'empresa i continguts sobre qualitat, sostenibilitat i neteja professional." : "Criterio técnico, novedades de la empresa y contenidos sobre calidad, sostenibilidad y limpieza profesional."}</p><EditorialLink to="/actualitat" ca={ca}>{ca ? "Ves a Actualitat" : "Ir a Actualidad"}</EditorialLink></Reveal>
        <Reveal delay={100}>
          <article className="home-news-card">
            <a href="https://www.diaridegirona.cat/economia/2026/12/18/neteja-empreses-olot-netgar-bc-137496738.html" target="_blank" rel="noopener noreferrer" className="home-news-card-media">
              <img src="/media/real/netgar-direccio-pere-iolanda-nil.jpg" alt={ca ? "La Iolanda, en Pere i en Nil Linares" : "Iolanda, Pedro y Nil Linares"} width={1920} height={1280} loading="lazy" />
            </a>
            <p className="home-news-card-meta">{ca ? "Premsa · Diari de Girona · 18 de desembre de 2026" : "Prensa · Diari de Girona · 18 de diciembre de 2026"}</p>
            <h3><a href="https://www.diaridegirona.cat/economia/2026/12/18/neteja-empreses-olot-netgar-bc-137496738.html" target="_blank" rel="noopener noreferrer">{ca ? "De pares a fills: els 30 anys de Netgar" : "De padres a hijos: los 30 años de Netgar"}</a></h3>
            <p>{ca ? "El diari repassa el relleu generacional, l'especialització B2B i la nova línia de consultoria." : "El diario repasa el relevo generacional, la especialización B2B y la nueva línea de consultoría."}</p>
            <div className="home-news-card-links">
              <a href="https://www.diaridegirona.cat/economia/2026/12/18/neteja-empreses-olot-netgar-bc-137496738.html" target="_blank" rel="noopener noreferrer" className="home-text-link">{ca ? "Llegir al Diari de Girona" : "Leer en el Diari de Girona"}<ArrowUpRight aria-hidden="true" /></a>
              <Link to="/actualitat/blogs/netgar-30-anys" className="home-text-link">{ca ? "La nostra història" : "Nuestra historia"}<ArrowRight aria-hidden="true" /></Link>
            </div>
          </article>
        </Reveal>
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
            <span className="home-band-number">05</span>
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