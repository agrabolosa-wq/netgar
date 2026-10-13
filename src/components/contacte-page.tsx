import { useState } from "react";
import {
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Clock,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Route as RouteIcon,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Reveal } from "@/components/reveal";
import { AmbientDecor } from "@/components/ambient-decor";
import { useLanguage, type Language } from "@/lib/i18n";
import heroImage from "@/assets/netgar-contact-hero.jpg";
import joinImage from "@/assets/netgar-team-join-mujer-lis.jpg";

type Bilingual = Record<Language, string>;

const paths: { id: string; icon: typeof CalendarCheck; step: string; title: Bilingual; text: Bilingual; action: Bilingual }[] = [
  {
    id: "sollicitud-visita",
    icon: CalendarCheck,
    step: "01",
    title: { ca: "Sol·licita una visita", es: "Solicita una visita" },
    text: {
      ca: "Vine'm a veure l'espai. Analitzem l'ús real, els punts crítics i et proposem un pla de neteja dimensionat, sense compromís.",
      es: "Visitamos tu espacio. Analizamos el uso real, los puntos críticos y te proponemos un plan de limpieza dimensionado, sin compromiso.",
    },
    action: { ca: "Demanar visita tècnica", es: "Pedir visita técnica" },
  },
  {
    id: "consultoria",
    icon: ClipboardList,
    step: "02",
    title: { ca: "Servei de consultoria", es: "Servicio de consultoría" },
    text: {
      ca: "Ja tens un servei de neteja i vols saber si funciona? Auditem, mesurem amb UNE-EN 13549 i et lliurem un pla de millora.",
      es: "¿Ya tienes un servicio de limpieza y quieres saber si funciona? Auditamos, medimos con UNE-EN 13549 y entregamos un plan de mejora.",
    },
    action: { ca: "Sol·licitar consultoria", es: "Solicitar consultoría" },
  },
  {
    id: "uneix-te",
    icon: HeartHandshake,
    step: "03",
    title: { ca: "Uneix-te a l'equip", es: "Únete al equipo" },
    text: {
      ca: "Busquem persones que cuidin els detalls. Formació, estabilitat i un equip que reconeix la feina ben feta.",
      es: "Buscamos personas que cuiden los detalles. Formación, estabilidad y un equipo que reconoce el trabajo bien hecho.",
    },
    action: { ca: "Enviar candidatura", es: "Enviar candidatura" },
  },
];

const commitments: { icon: typeof Clock; title: Bilingual; text: Bilingual }[] = [
  {
    icon: Clock,
    title: { ca: "Resposta en 24 h laborables", es: "Respuesta en 24 h laborables" },
    text: {
      ca: "Cada sol·licitud la revisa una persona de l'equip tècnic, no un contestador automàtic.",
      es: "Cada solicitud la revisa una persona del equipo técnico, no un contestador automático.",
    },
  },
  {
    icon: RouteIcon,
    title: { ca: "Girona i comarques", es: "Girona y comarcas" },
    text: {
      ca: "Base a Olot, amb equips desplaçats per la Garrotxa, el Gironès, la Selva, l'Alt Empordà i Osona.",
      es: "Base en Olot, con equipos desplazados por la Garrotxa, el Gironès, la Selva, el Alt Empordà y Osona.",
    },
  },
  {
    icon: ShieldCheck,
    title: { ca: "Interlocutor únic", es: "Interlocutor único" },
    text: {
      ca: "Un responsable assignat des de la primera visita fins al seguiment del servei.",
      es: "Un responsable asignado desde la primera visita hasta el seguimiento del servicio.",
    },
  },
];

const values: { icon: typeof Users; title: Bilingual; text: Bilingual }[] = [
  {
    icon: HandHeart,
    title: { ca: "Les persones primer", es: "Las personas primero" },
    text: {
      ca: "Coneixem el nom de tothom. Escoltem el que passa a cada centre perquè qui hi treballa és qui millor el coneix.",
      es: "Conocemos el nombre de todos. Escuchamos lo que ocurre en cada centro porque quien trabaja allí es quien mejor lo conoce.",
    },
  },
  {
    icon: GraduationCap,
    title: { ca: "Formació contínua", es: "Formación continua" },
    text: {
      ca: "Formem en productes, protocols, seguretat i bones pràctiques ambientals. Ningú comença sol.",
      es: "Formamos en productos, protocolos, seguridad y buenas prácticas ambientales. Nadie empieza solo.",
    },
  },
  {
    icon: ShieldCheck,
    title: { ca: "Estabilitat i conveni", es: "Estabilidad y convenio" },
    text: {
      ca: "Contractació estable, condicions clares i horaris compatibles amb la vida de cadascú.",
      es: "Contratación estable, condiciones claras y horarios compatibles con la vida de cada persona.",
    },
  },
  {
    icon: Sparkles,
    title: { ca: "Feina reconeguda", es: "Trabajo reconocido" },
    text: {
      ca: "Treballem amb mètode i qualitat certificada: la teva feina es mesura, es valora i es defensa.",
      es: "Trabajamos con método y calidad certificada: tu trabajo se mide, se valora y se defiende.",
    },
  },
];

export function ContactePage() {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  const copy = (value: Bilingual) => value[lang];
  const [tab, setTab] = useState<"visita" | "consultoria">("visita");
  const [sent, setSent] = useState<string | null>(null);

  const submit = (key: string) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const labels: Record<string, string> = {
      nom: ca ? "Nom i cognoms" : "Nombre y apellidos",
      empresa: ca ? "Empresa o entitat" : "Empresa o entidad",
      email: ca ? "Correu electrònic" : "Correo electrónico",
      telefon: ca ? "Telèfon" : "Teléfono",
      espai: ca ? "Tipus d'espai" : "Tipo de espacio",
      poblacio: ca ? "Població" : "Población",
      ambit: ca ? "Àmbit" : "Ámbito",
      centres: ca ? "Nombre de centres" : "Número de centros",
      area: ca ? "Àrea" : "Área",
      disponibilitat: ca ? "Disponibilitat" : "Disponibilidad",
      missatge: ca ? "Missatge" : "Mensaje",
    };
    const subjects: Record<string, string> = {
      visita: ca ? "Sol·licitud de visita tècnica" : "Solicitud de visita técnica",
      consultoria: ca ? "Sol·licitud de consultoria de neteja" : "Solicitud de consultoría de limpieza",
      feina: ca ? "Candidatura espontània" : "Candidatura espontánea",
    };
    const lines: string[] = [];
    for (const [name, value] of data.entries()) {
      if (typeof value !== "string" || !value.trim()) continue;
      lines.push(`${labels[name] ?? name}: ${value.trim()}`);
    }
    const subject = `${subjects[key] ?? "Netgar"} — ${String(data.get("nom") ?? "")}`.trim();
    const href = `mailto:netgar@netgar.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    setSent(key);
  };


  const privacy = (
    <span>
      {ca ? "He llegit i accepto la" : "He leído y acepto la"}{" "}
      <Link to="/privacitat" className="text-primary underline underline-offset-2">
        {ca ? "política de privacitat" : "política de privacidad"}
      </Link>
      .
    </span>
  );

  return <>
    <section className="contact-hero relative overflow-hidden">
      <AmbientDecor variant="b" />
      <div className="home-shell relative z-10 grid gap-14 py-20 md:grid-cols-12 md:items-end md:py-28 lg:py-32">
        <Reveal className="md:col-span-6">
          <p className="section-kicker">{ca ? "Netgar · Olot, Girona" : "Netgar · Olot, Girona"}</p>
          <h1 className="page-title mt-8">
            {ca ? "Parlem de com" : "Hablemos de cómo"} <span className="text-primary">{ca ? "cuidar el teu espai." : "cuidar tu espacio."}</span>
          </h1>
          <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
            {ca
              ? "Fa més de trenta anys que acompanyem empreses, institucions i indústries de Girona. Tota relació comença igual: escoltant."
              : "Llevamos más de treinta años acompañando a empresas, instituciones e industrias de Girona. Toda relación empieza igual: escuchando."}
          </p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-6">
          <figure className="contact-hero-media">
            <img src={heroImage} alt={ca ? "Recepció lluminosa i neta d'un espai corporatiu" : "Recepción luminosa y limpia de un espacio corporativo"} width={1536} height={1024} fetchPriority="high" />
          </figure>
        </Reveal>
      </div>
    </section>

    <section className="contact-paths">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">{ca ? "Tres camins" : "Tres caminos"}</p>
          <h2 className="section-title mt-6">{ca ? "Digues-nos què necessites." : "Dinos qué necesitas."}</h2>
        </Reveal>
        <div className="contact-path-grid mt-14">
          {paths.map((path, index) => (
            <Reveal key={path.id} delay={index * 90}>
              <a href={`#${path.id}`} className="contact-path">
                <span className="contact-path-step">{path.step}</span>
                <path.icon aria-hidden="true" />
                <h3>{copy(path.title)}</h3>
                <p>{copy(path.text)}</p>
                <span className="contact-path-action">
                  {copy(path.action)}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="contact-request-section" id="sollicitud-visita">
      <div className="home-shell grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="section-kicker">{ca ? "Sol·licituds" : "Solicitudes" }</p>
          <h2 className="section-title mt-6">{ca ? "Comencem pel teu espai." : "Empecemos por tu espacio."}</h2>
          <p className="mt-8 text-base leading-8 text-muted-foreground">
            {ca
              ? "Tria el punt de partida. Si dubtes, comença per la visita: sobre el terreny sempre entenem millor què cal."
              : "Elige el punto de partida. Si dudas, empieza por la visita: sobre el terreno siempre entendemos mejor qué hace falta."}
          </p>
          <ul className="contact-commitments mt-12">
            {commitments.map((item) => (
              <li key={item.title.ca}>
                <item.icon aria-hidden="true" />
                <div>
                  <strong>{copy(item.title)}</strong>
                  <p>{copy(item.text)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="contact-direct mt-12">
            <a href="mailto:netgar@netgar.com"><Mail aria-hidden="true" />netgar@netgar.com</a>
            <a href="tel:+34972266129"><Phone aria-hidden="true" />972 26 61 29</a>
            <p><MapPin aria-hidden="true" />C/ Terrassa 31, 17800 Olot (Girona)</p>
          </div>
        </Reveal>

        <Reveal delay={120} className="md:col-span-7">
          <div className="contact-form-card" id="consultoria">
            <div className="consultoria-tabs" role="tablist" aria-label={ca ? "Tipus de sol·licitud" : "Tipo de solicitud"}>
              <button type="button" role="tab" aria-selected={tab === "visita"} className="consultoria-tab" data-active={tab === "visita" ? "" : undefined} onClick={() => setTab("visita")}>
                <CalendarCheck aria-hidden="true" />
                {ca ? "Visita tècnica" : "Visita técnica"}
              </button>
              <button type="button" role="tab" aria-selected={tab === "consultoria"} className="consultoria-tab" data-active={tab === "consultoria" ? "" : undefined} onClick={() => setTab("consultoria")}>
                <ClipboardList aria-hidden="true" />
                {ca ? "Consultoria" : "Consultoría"}
              </button>
            </div>

            {tab === "visita" ? (
              <form className="contact-form" onSubmit={submit("visita")}>
                <p className="contact-form-lead">{ca ? "Visitem l'espai, prenem mides i et lliurem una proposta de servei clara." : "Visitamos el espacio, tomamos medidas y te entregamos una propuesta de servicio clara."}</p>
                <div className="contact-form-grid">
                  <label>{ca ? "Nom i cognoms" : "Nombre y apellidos"}<input required className="form-field" name="nom" /></label>
                  <label>{ca ? "Empresa o entitat" : "Empresa o entidad"}<input required className="form-field" name="empresa" /></label>
                  <label>{ca ? "Correu electrònic" : "Correo electrónico"}<input required type="email" className="form-field" name="email" /></label>
                  <label>{ca ? "Telèfon" : "Teléfono"}<input required type="tel" className="form-field" name="telefon" /></label>
                  <label>{ca ? "Tipus d'espai" : "Tipo de espacio"}
                    <select required className="form-field" name="espai" defaultValue="">
                      <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
                      <option>{ca ? "Oficines i despatxos" : "Oficinas y despachos"}</option>
                      <option>{ca ? "Indústria i alimentació" : "Industria y alimentación"}</option>
                      <option>{ca ? "Sanitari i sociosanitari" : "Sanitario y sociosanitario"}</option>
                      <option>{ca ? "Educació" : "Educación"}</option>
                      <option>{ca ? "Comunitats i espais públics" : "Comunidades y espacios públicos"}</option>
                      <option>{ca ? "Altres" : "Otros"}</option>
                    </select>
                  </label>
                  <label>{ca ? "Població" : "Población"}<input required className="form-field" name="poblacio" /></label>
                </div>
                <label className="contact-form-full">{ca ? "Què vols resoldre?" : "¿Qué quieres resolver?"}<textarea required rows={4} className="form-field resize-none" name="missatge" /></label>
                <label className="contact-check"><Checkbox required className="mt-0.5" />{privacy}</label>
                <div className="contact-form-footer">
                  <Button variant="editorial" size="lg" type="submit">{ca ? "Sol·licitar visita" : "Solicitar visita"}<ArrowUpRight /></Button>
                  {sent === "visita" && <p className="contact-sent" role="status">{ca ? "S'ha obert el teu gestor de correu amb la sol·licitud cap a netgar@netgar.com. Envia-la per completar-la." : "Se ha abierto tu gestor de correo con la solicitud hacia netgar@netgar.com. Envíala para completarla."}</p>}
                </div>
              </form>
            ) : (
              <form className="contact-form" onSubmit={submit("consultoria")}>
                <p className="contact-form-lead">{ca ? "Auditem el servei actual, mesurem els resultats i et proposem un pla de millora." : "Auditamos el servicio actual, medimos los resultados y te proponemos un plan de mejora."}</p>
                <div className="contact-form-grid">
                  <label>{ca ? "Nom i cognoms" : "Nombre y apellidos"}<input required className="form-field" name="nom" /></label>
                  <label>{ca ? "Empresa o entitat" : "Empresa o entidad"}<input required className="form-field" name="empresa" /></label>
                  <label>{ca ? "Correu electrònic" : "Correo electrónico"}<input required type="email" className="form-field" name="email" /></label>
                  <label>{ca ? "Telèfon" : "Teléfono"}<input required type="tel" className="form-field" name="telefon" /></label>
                  <label>{ca ? "Àmbit de la consultoria" : "Ámbito de la consultoría"}
                    <select required className="form-field" name="ambit" defaultValue="">
                      <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
                      <option>{ca ? "Auditoria del servei actual" : "Auditoría del servicio actual"}</option>
                      <option>{ca ? "Pla de neteja i desinfecció" : "Plan de limpieza y desinfección"}</option>
                      <option>{ca ? "Control de qualitat UNE-EN 13549" : "Control de calidad UNE-EN 13549"}</option>
                      <option>{ca ? "Formació d'equips propis" : "Formación de equipos propios"}</option>
                      <option>{ca ? "Optimització de costos" : "Optimización de costes"}</option>
                    </select>
                  </label>
                  <label>{ca ? "Nombre de centres" : "Número de centros"}<input className="form-field" name="centres" /></label>
                </div>
                <label className="contact-form-full">{ca ? "Context i objectius" : "Contexto y objetivos"}<textarea required rows={4} className="form-field resize-none" name="missatge" /></label>
                <label className="contact-check"><Checkbox required className="mt-0.5" />{privacy}</label>
                <div className="contact-form-footer">
                  <Button variant="editorial" size="lg" type="submit">{ca ? "Sol·licitar consultoria" : "Solicitar consultoría"}<ArrowUpRight /></Button>
                  {sent === "consultoria" && <p className="contact-sent" role="status">{ca ? "S'ha obert el teu gestor de correu amb la sol·licitud cap a netgar@netgar.com. Envia-la per completar-la." : "Se ha abierto tu gestor de correo con la solicitud hacia netgar@netgar.com. Envíala para completarla."}</p>}
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>

    <section className="contact-join" id="uneix-te">
      <div className="home-shell">
        <div className="grid gap-16 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-6">
            <p className="section-kicker">{ca ? "Uneix-te a nosaltres" : "Únete a nosotros"}</p>
            <h2 className="section-title mt-6">{ca ? "Aquí la feina té nom i cara." : "Aquí el trabajo tiene nombre y cara."}</h2>
            <p className="mt-8 text-base leading-8 text-muted-foreground">
              {ca
                ? "Netgar som més de cent persones que cada dia deixen un espai millor del que se l'han trobat. No busquem mans: busquem criteri, cura i ganes de fer les coses bé."
                : "Netgar somos más de cien personas que cada día dejan un espacio mejor del que encontraron. No buscamos manos: buscamos criterio, cuidado y ganas de hacer las cosas bien."}
            </p>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              {ca
                ? "Si t'agrada l'ofici i vols un equip que t'escolti, et formi i et reconegui, aquest és el teu lloc."
                : "Si te gusta el oficio y quieres un equipo que te escuche, te forme y te reconozca, este es tu sitio."}
            </p>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6">
            <figure className="contact-join-media">
              <img src={joinImage} alt={ca ? "Dos professionals de neteja de Netgar conversant en un passadís lluminós" : "Dos profesionales de limpieza de Netgar conversando en un pasillo luminoso"} width={1536} height={1024} loading="lazy" />
            </figure>
          </Reveal>
        </div>

        <div className="contact-value-grid mt-20">
          {values.map((value, index) => (
            <Reveal key={value.title.ca} delay={index * 80}>
              <article className="contact-value">
                <value.icon aria-hidden="true" />
                <h3>{copy(value.title)}</h3>
                <p>{copy(value.text)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 border border-border bg-background p-8 md:flex-row md:items-center md:gap-10">
            <div>
              <h3 className="text-xl font-medium">{ca ? "Treballa amb nosaltres" : "Trabaja con nosotros"}</h3>
              <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">
                {ca ? "Consulta les ofertes de feina obertes o envia'ns la teva candidatura." : "Consulta las ofertas de trabajo abiertas o envíanos tu candidatura."}
              </p>
            </div>
            <Button asChild variant="editorial" className="shrink-0">
              <Link to="/contacta/treballa-amb-nosaltres">{ca ? "Veure ofertes" : "Ver ofertas"}<ArrowUpRight /></Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={100} className="contact-join-form-wrap mt-20">
          <div className="contact-join-intro">
            <Users aria-hidden="true" />
            <h3>{ca ? "Envia'ns la teva candidatura" : "Envíanos tu candidatura"}</h3>
            <p>{ca ? "Guardem totes les candidatures i et contactem quan hi ha una vacant que encaixa amb el teu perfil i la teva zona." : "Guardamos todas las candidaturas y te contactamos cuando hay una vacante que encaja con tu perfil y tu zona."}</p>
          </div>
          <form className="contact-form" onSubmit={submit("feina")}>
            <div className="contact-form-grid">
              <label>{ca ? "Nom i cognoms" : "Nombre y apellidos"}<input required className="form-field" name="nom" /></label>
              <label>{ca ? "Telèfon" : "Teléfono"}<input required type="tel" className="form-field" name="telefon" /></label>
              <label>{ca ? "Correu electrònic" : "Correo electrónico"}<input required type="email" className="form-field" name="email" /></label>
              <label>{ca ? "Població" : "Población"}<input required className="form-field" name="poblacio" /></label>
              <label>{ca ? "Àrea d'interès" : "Área de interés"}
                <select required className="form-field" name="area" defaultValue="">
                  <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
                  <option>{ca ? "Neteja d'oficines i edificis" : "Limpieza de oficinas y edificios"}</option>
                  <option>{ca ? "Neteja industrial i alimentària" : "Limpieza industrial y alimentaria"}</option>
                  <option>{ca ? "Serveis tècnics especialitzats" : "Servicios técnicos especializados"}</option>
                  <option>{ca ? "Encarregat/da d'equip" : "Encargado/a de equipo"}</option>
                  <option>{ca ? "Administració i oficina tècnica" : "Administración y oficina técnica"}</option>
                </select>
              </label>
              <label>{ca ? "Disponibilitat" : "Disponibilidad"}
                <select required className="form-field" name="disponibilitat" defaultValue="">
                  <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
                  <option>{ca ? "Matins" : "Mañanas"}</option>
                  <option>{ca ? "Tardes" : "Tardes"}</option>
                  <option>{ca ? "Nits" : "Noches"}</option>
                  <option>{ca ? "Jornada completa" : "Jornada completa"}</option>
                  <option>{ca ? "Caps de setmana" : "Fines de semana"}</option>
                </select>
              </label>
            </div>
            <label className="contact-form-full">{ca ? "Explica'ns breument la teva experiència" : "Cuéntanos brevemente tu experiencia"}<textarea required rows={4} className="form-field resize-none" name="missatge" /></label>
            <label className="contact-check"><Checkbox required className="mt-0.5" />{privacy}</label>
            <div className="contact-form-footer">
              <Button variant="editorial" size="lg" type="submit">{ca ? "Enviar candidatura" : "Enviar candidatura"}<ArrowUpRight /></Button>
              {sent === "feina" && <p className="contact-sent" role="status">{ca ? "S'ha obert el teu gestor de correu amb la candidatura cap a netgar@netgar.com. Envia-la per completar-la." : "Se ha abierto tu gestor de correo con la candidatura hacia netgar@netgar.com. Envíala para completarla."}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>

    <section className="contact-info-band">
      <div className="home-shell grid gap-10 md:grid-cols-3">
        <div>
          <p className="section-kicker">{ca ? "Horari d'atenció" : "Horario de atención"}</p>
          <p className="mt-4">{ca ? "Dilluns a divendres, de 8.00 a 17.00 h" : "Lunes a viernes, de 8.00 a 17.00 h"}</p>
        </div>
        <div>
          <p className="section-kicker">{ca ? "On som" : "Dónde estamos"}</p>
          <p className="mt-4">C/ Terrassa 31, 17800 Olot (Girona)</p>
        </div>
        <div>
          <p className="section-kicker">{ca ? "Serveis puntuals" : "Servicios puntuales"}</p>
          <p className="mt-4">{ca ? "Neteges de xoc, finals d'obra i imprevistos: truca'ns i ho organitzem." : "Limpiezas de choque, finales de obra e imprevistos: llámanos y lo organizamos."}</p>
        </div>
      </div>
    </section>

    <section className="contact-info-band" id="zones-servei" aria-labelledby="zones-title">
      <div className="home-shell grid gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="section-kicker">{ca ? "Zones de servei" : "Zonas de servicio"}</p>
          <h2 id="zones-title" className="mt-4">{ca ? "Neteja professional a Olot, Girona, comarques gironines i Osona" : "Limpieza profesional en Olot, Girona, comarcas gerundenses y Osona"}</h2>
        </div>
        <div>
          <p>{ca
            ? "Des de la nostra seu a Olot donem servei de neteja professional, neteja industrial i consultoria d'higiene a empreses, indústries, oficines, establiments i equipaments públics de tota la província de Girona i d'Osona."
            : "Desde nuestra sede en Olot ofrecemos limpieza profesional, limpieza industrial y consultoría de higiene a empresas, industrias, oficinas, establecimientos y equipamientos públicos de toda la provincia de Girona y de Osona."}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
            {["Olot", "Garrotxa", "Girona", "Gironès", "Pla de l'Estany", "Ripollès", "Selva", "Alt Empordà", "Baix Empordà", "Osona"].map((z) => <li key={z}>{z}</li>)}
          </ul>
          <p className="mt-6 text-muted-foreground">{ca ? "Treballes fora d'aquestes zones? Explica'ns el teu cas i ho valorem." : "¿Estás fuera de estas zonas? Cuéntanos tu caso y lo valoramos."}</p>
        </div>
      </div>
    </section>
  </>;
}
