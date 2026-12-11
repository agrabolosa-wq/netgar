import politica from "@/assets/politica-qualitat.pdf.asset.json";
import { Download, FileText } from "lucide-react";
import { ArrowRight, ImagePlus, Leaf, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";
import equipGrup from "@/assets/netgar-equip-grup.jpg.asset.json";
import seuFacana from "@/assets/netgar-seu-fachada.jpg.asset.json";
import operariaTerra from "@/assets/netgar-operaria-terra.jpg.asset.json";
import historia02 from "@/assets/netgar-historia-02.jpg.asset.json";
import direccioGeneral from "@/assets/netgar-team-direccio-general-2.jpg.asset.json";
import adjunta1 from "@/assets/netgar-team-adjunta-1.jpg.asset.json";
import adjunta2 from "@/assets/netgar-team-adjunta-2.jpg.asset.json";
import domniki from "@/assets/netgar-team-domniki.jpg.asset.json";
import natalia from "@/assets/netgar-team-natalia.jpg.asset.json";
import ana from "@/assets/netgar-team-ana.jpg.asset.json";
import aina from "@/assets/netgar-team-aina.jpg.asset.json";
import zou from "@/assets/netgar-team-zou.jpg.asset.json";
import marta from "@/assets/netgar-team-marta.jpg.asset.json";
import isabel from "@/assets/netgar-team-isabel.jpg.asset.json";
import soledad from "@/assets/netgar-team-soledad.jpg.asset.json";
import josep from "@/assets/netgar-team-josep.jpg.asset.json";

type Bilingual = Record<Language, string>;

const historyChapters: { date: string; title: Bilingual; paragraphs: Bilingual[]; image?: { src: string; alt: Bilingual; width: number; height: number } }[] = [
  {
    date: "1996",
    title: { ca: "Uns inicis marcats per l'esforç personal", es: "Unos inicios marcados por el esfuerzo personal" },
    paragraphs: [
      {
        ca: "Netgar té l'origen l'any 1996, quan en Pedro va emprendre en solitari l'activitat de neteja de xemeneies, atenent personalment cadascun dels seus clients. Aquell primer projecte, humil en els seus inicis, es fonamentava en uns principis que amb el temps s'han convertit en la senya d'identitat de l'empresa: la proximitat amb el client, la constància en el treball ben fet i un compromís ferm amb la satisfacció de qui hi confiava.",
        es: "Netgar tiene su origen en el año 1996, cuando Pedro emprendió en solitario la actividad de limpieza de chimeneas, atendiendo personalmente a cada uno de sus clientes. Aquel primer proyecto, humilde en sus inicios, se fundamentaba en unos principios que con el tiempo se han convertido en la seña de identidad de la empresa: la proximidad con el cliente, la constancia en el trabajo bien hecho y un firme compromiso con la satisfacción de quienes confiaban en él.",
      },
      {
        ca: "Poc després, la incorporació de la seva esposa a l'activitat diària va suposar un primer pas en la consolidació del projecte. Treballant colze a colze, van ampliar progressivament la cartera de serveis i van aconseguir guanyar-se la confiança d'alguns dels clients més rellevants de la zona, sentant les bases del que amb els anys esdevindria una empresa de referència en el sector de la neteja professional.",
        es: "Poco después, la incorporación de su esposa a la actividad diaria supuso un primer paso en la consolidación del proyecto. Trabajando codo con codo, ampliaron progresivamente la cartera de servicios y lograron ganarse la confianza de algunos de los clientes más relevantes de la zona, sentando las bases de lo que con los años se convertiría en una empresa de referencia en el sector de la limpieza profesional.",
      },
    ],
  },
  {
    date: "02",
    title: { ca: "La professionalització i el creixement de l'organització", es: "La profesionalización y el crecimiento de la organización" },
    paragraphs: [
      {
        ca: "Amb el pas del temps, la incorporació de la segona generació familiar, la Iolanda i en Nil Linares, a l'equip directiu va marcar un punt d'inflexió en la trajectòria de l'empresa. Amb una visió orientada a la professionalització de l'organització i a l'impuls d'un creixement sostingut, van liderar la transformació d'un petit equip centrat exclusivament en l'operativa de neteja cap a una estructura empresarial sòlida i ben organitzada.",
        es: "Con el paso del tiempo, la incorporación de la segunda generación familiar, Iolanda y Nil Linares, al equipo directivo marcó un punto de inflexión en la trayectoria de la empresa. Con una visión orientada a la profesionalización de la organización y al impulso de un crecimiento sostenido, lideraron la transformación de un pequeño equipo centrado exclusivamente en la operativa de limpieza hacia una estructura empresarial sólida y bien organizada.",
      },
      {
        ca: "Aquest procés ha permès que Netgar es consolidi avui com una empresa de més de 100 professionals, amb un equip d'oficines de més de 10 persones dedicades a la gestió, la coordinació i el suport continu dels serveis. Aquesta evolució no només ha significat un creixement quantitatiu, sinó també un salt qualitatiu en la manera d'entendre i gestionar el negoci, incorporant processos, eines i criteris propis d'una organització moderna i professionalitzada.",
        es: "Este proceso ha permitido que Netgar se consolide hoy como una empresa de más de 100 profesionales, con un equipo de oficinas de más de 10 personas dedicadas a la gestión, la coordinación y el apoyo continuo de los servicios. Esta evolución no solo ha significado un crecimiento cuantitativo, sino también un salto cualitativo en la forma de entender y gestionar el negocio, incorporando procesos, herramientas y criterios propios de una organización moderna y profesionalizada.",
      },
    ],
    image: {
      src: historia02.url,
      alt: { ca: "Tres membres de l'equip de Netgar davant del rètol corporatiu de la marca", es: "Tres miembros del equipo de Netgar ante el rótulo corporativo de la marca" },
      width: 1920,
      height: 1536,
    },
  },
  {
    date: "2020—26",
    title: { ca: "Un compromís ferm amb la qualitat, el medi ambient i les persones", es: "Un compromiso firme con la calidad, el medio ambiente y las personas" },
    paragraphs: [
      {
        ca: "Al llarg d'aquesta trajectòria, Netgar ha mantingut un compromís inalterable amb tres pilars fonamentals: la qualitat del servei, el respecte pel medi ambient i la seguretat de les persones. Aquest compromís, que ha guiat cadascuna de les decisions estratègiques de l'empresa, s'ha vist reconegut formalment amb l'obtenció de la certificació ISO 9001 l'any 2020 i, més recentment, de la certificació ISO 14001 l'any 2026.",
        es: "A lo largo de esta trayectoria, Netgar ha mantenido un compromiso inalterable con tres pilares fundamentales: la calidad del servicio, el respeto por el medio ambiente y la seguridad de las personas. Este compromiso, que ha guiado cada una de las decisiones estratégicas de la empresa, ha sido reconocido formalmente con la obtención de la certificación ISO 9001 en el año 2020 y, más recientemente, de la certificación ISO 14001 en el año 2026.",
      },
      {
        ca: "Aquestes certificacions no representen només un reconeixement extern, sinó la traducció d'una manera d'entendre el negoci orientada a la millora contínua dels processos, a la reducció de l'impacte ambiental de l'activitat i a la satisfacció efectiva del client en cadascun dels serveis prestats.",
        es: "Estas certificaciones no representan únicamente un reconocimiento externo, sino la traducción de una forma de entender el negocio orientada a la mejora continua de los procesos, a la reducción del impacto ambiental de la actividad y a la satisfacción efectiva del cliente en cada uno de los servicios prestados.",
      },
    ],
  },
  {
    date: "30",
    title: { ca: "Trenta anys de trajectòria, un compromís que es manté", es: "Treinta años de trayectoria, un compromiso que se mantiene" },
    paragraphs: [
      {
        ca: "Trenta anys després dels seus inicis, Netgar continua fidel als valors que en van definir el naixement: l'atenció personalitzada, la serietat, la discreció i la confidencialitat en el servei a empreses. Una empresa que ha crescut de manera notable en dimensió i en capacitats, però que manté intacta la vocació de servei i el rigor professional que la van fer créixer des del primer dia.",
        es: "Treinta años después de sus inicios, Netgar sigue fiel a los valores que definieron su nacimiento: la atención personalizada, la seriedad, la discreción y la confidencialidad en el servicio a empresas. Una empresa que ha crecido notablemente en dimensión y capacidades, pero que mantiene intactas la vocación de servicio y el rigor profesional que la hicieron crecer desde el primer día.",
      },
      {
        ca: "Avui, Netgar afronta el futur amb la mateixa determinació amb què va afrontar els seus inicis, aplicant l'experiència acumulada al llarg de tres dècades per continuar oferint un servei d'excel·lència, adaptat a les necessitats de cada client i compromès amb els més alts estàndards de qualitat, professionalitat i responsabilitat mediambiental.",
        es: "Hoy, Netgar afronta el futuro con la misma determinación con la que afrontó sus inicios, aplicando la experiencia acumulada a lo largo de tres décadas para seguir ofreciendo un servicio de excelencia, adaptado a las necesidades de cada cliente y comprometido con los más altos estándares de calidad, profesionalidad y responsabilidad medioambiental.",
      },
    ],
  },
];

type TeamSlot = { name: string; role: Bilingual; desc?: Bilingual; photo?: { url: string }; zoom?: number; pos?: string; dy?: string };

const directionSlots: TeamSlot[] = [
  { name: "Pedro Linares", role: { ca: "Membre del Consell Directiu", es: "Miembro del Consejo Directivo" }, desc: { ca: "Fundador de Netgar l'any 1996. Des del Consell Directiu aporta la visió i l'experiència de gairebé trenta anys d'ofici que han fet créixer l'empresa.", es: "Fundador de Netgar en 1996. Desde el Consejo Directivo aporta la visión y la experiencia de casi treinta años de oficio que han hecho crecer la empresa." }, photo: direccioGeneral, zoom: 1.22, dy: "0 -10%" },
  { name: "Iolanda Linares", role: { ca: "Directora", es: "Directora" }, desc: { ca: "Dirigeix Netgar al costat d'en Nil: estratègia, relació amb els clients i coordinació de tots els departaments perquè cada servei respongui al que s'ha compromès.", es: "Dirige Netgar junto a Nil: estrategia, relación con los clientes y coordinación de todos los departamentos para que cada servicio responda a lo comprometido." }, photo: adjunta1 },
  { name: "Nil Linares", role: { ca: "Director", es: "Director" }, desc: { ca: "Dirigeix l'empresa amb la Iolanda i impulsa el creixement de Netgar, els nous serveis i una organització preparada per a la propera etapa.", es: "Dirige la empresa con Iolanda e impulsa el crecimiento de Netgar, los nuevos servicios y una organización preparada para la próxima etapa." }, photo: adjunta2 },
];

const directionPairSlots: TeamSlot[] = [
  { name: "Domniki Konstantinidou", role: { ca: "Recepció", es: "Recepción" }, desc: { ca: "Primer punt de contacte de Netgar. Atén clients, proveïdors i visites, gestiona trucades i sol·licituds i dona suport a la resta de departaments.", es: "Primer punto de contacto de Netgar. Atiende a clientes, proveedores y visitas, gestiona llamadas y solicitudes y da soporte al resto de departamentos." }, photo: domniki },
  { name: "Natalia Kozoriz", role: { ca: "Operacions i planificació", es: "Operaciones y planificación" }, desc: { ca: "Planifica els serveis perquè cada equip sigui on toca i quan toca: horaris, rutes i agendes coordinades amb les necessitats de cada client.", es: "Planifica los servicios para que cada equipo esté donde toca y cuando toca: horarios, rutas y agendas coordinadas con las necesidades de cada cliente." }, photo: natalia, zoom: 1.12 },
  { name: "Ana Gálvez", role: { ca: "Operacions i planificació", es: "Operaciones y planificación" }, desc: { ca: "Organitza el dia a dia operatiu: programació de serveis, gestió d'horaris i rutes, i ajustos ràpids quan un client necessita un canvi.", es: "Organiza el día a día operativo: programación de servicios, gestión de horarios y rutas, y ajustes rápidos cuando un cliente necesita un cambio." }, photo: ana, zoom: 1.12 },
  { name: "Aina Grabolosa", role: { ca: "Qualitat i medi ambient", es: "Calidad y medio ambiente" }, desc: { ca: "Responsable del sistema de gestió integrat ISO 9001 i ISO 14001: procediments, indicadors, auditories i millora contínua de tota l'organització.", es: "Responsable del sistema de gestión integrado ISO 9001 e ISO 14001: procedimientos, indicadores, auditorías y mejora continua de toda la organización." }, photo: aina },
  { name: "Mounssef Zoubair", role: { ca: "Administració i compres", es: "Administración y compras" }, desc: { ca: "Gestiona l'administració, la facturació i les compres, i és l'interlocutor amb els proveïdors perquè als equips no els falti mai material ni producte.", es: "Gestiona la administración, la facturación y las compras, y es el interlocutor con los proveedores para que a los equipos nunca les falte material ni producto." }, photo: zou, zoom: 1.08 },
  { name: "Marta Roma", role: { ca: "Gestió de persones", es: "Gestión de personas" }, desc: { ca: "Acompanya les persones de Netgar en tot el seu recorregut: selecció, incorporació, contractació i benestar de l'equip.", es: "Acompaña a las personas de Netgar en todo su recorrido: selección, incorporación, contratación y bienestar del equipo." }, photo: marta, zoom: 1.061 },
  { name: "Isabel Sabariego", role: { ca: "Supervisora de qualitat", es: "Supervisora de calidad" }, desc: { ca: "Supervisa els serveis sobre el terreny i vetlla perquè la feina diària compleixi els estàndards de qualitat i els requisits ISO 9001 i ISO 14001.", es: "Supervisa los servicios sobre el terreno y vela por que el trabajo diario cumpla los estándares de calidad y los requisitos ISO 9001 e ISO 14001." }, photo: isabel, pos: "center 85%" },
  { name: "Soledad Rodríguez", role: { ca: "Encarregada d'equip", es: "Encargada de equipo" }, desc: { ca: "Coordina i gestiona els equips de neteja, n'organitza la formació i és el referent directe del personal en el dia a dia del servei.", es: "Coordina y gestiona los equipos de limpieza, organiza su formación y es la referencia directa del personal en el día a día del servicio." }, photo: soledad, pos: "center 72%" },
  { name: "Josep Casado", role: { ca: "Encarregat d'equip", es: "Encargado de equipo" }, desc: { ca: "Coordina equips i formació i lidera els serveis tècnics: treballs en altura, neteja de vidres i intervencions puntuals.", es: "Coordina equipos y formación y lidera los servicios técnicos: trabajos en altura, limpieza de cristales e intervenciones puntuales." }, photo: josep, pos: "center 72%" },
];

function TeamCard({ person, lang, delay }: { person: TeamSlot; lang: "ca" | "es"; delay: number }) {
  const nameIsPlaceholder = person.name === "Nom i cognoms";
  const roleIsPlaceholder = person.role.ca === "Càrrec";
  const name = nameIsPlaceholder ? (lang === "ca" ? "Nom i cognoms" : "Nombre y apellidos") : person.name;
  const subject = nameIsPlaceholder
    ? (lang === "ca" ? "d'un membre de l'equip de Netgar" : "de un miembro del equipo de Netgar")
    : `de ${person.name}`;
  const area = roleIsPlaceholder ? "" : (lang === "ca" ? `, ${person.role.ca.toLowerCase()}` : `, ${person.role.es.toLowerCase()}`);
  const alt = `${lang === "ca" ? "Retrat professional" : "Retrato profesional"} ${subject}${area}`;
  return (
    <Reveal delay={delay} className="team-card">
      {person.photo
        ? <div className="team-photo"><img src={person.photo.url} alt={alt} width={1280} height={1920} loading="lazy" style={{ objectPosition: person.pos, scale: person.zoom ?? 1, translate: person.dy ?? "0px 0px", transformOrigin: "center top" }} /></div>
        : <div className="team-photo-placeholder"><ImagePlus aria-hidden="true" /><span>{lang === "ca" ? "Afegir retrat" : "Añadir retrato"}</span></div>}
      <div className="border-t border-border pt-5"><p className="text-xl font-medium">{name}</p><p className="mt-1 text-sm font-semibold text-primary">{person.role[lang]}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{person.desc ? person.desc[lang] : (lang === "ca" ? "Breu descripció de la persona, la seva experiència i la responsabilitat que assumeix dins l'equip." : "Breve descripción de la persona, su experiencia y la responsabilidad que asume dentro del equipo.")}</p></div>
    </Reveal>
  );
}

const pillars = [
  { icon: RefreshCw, title: { ca: "Millora contínua", es: "Mejora continua" }, text: { ca: "Evolucionem processos, serveis i equips.", es: "Evolucionamos procesos, servicios y equipos." }, longText: { ca: "Aspirem a ser una empresa de referència en el sector de la neteja professional, apostant de manera constant per la millora contínua dels nostres processos, serveis i equips de treball, amb l'objectiu d'oferir sempre el millor resultat possible a cada client.", es: "Aspiramos a ser una empresa de referencia en el sector de la limpieza profesional, apostando de forma constante por la mejora continua de nuestros procesos, servicios y equipos de trabajo, con el objetivo de ofrecer siempre el mejor resultado posible a cada cliente." }, link: "/metode-netgar", linkText: { ca: "Descobreix el Mètode Netgar", es: "Descubre el Método Netgar" } },
  { icon: ShieldCheck, title: { ca: "Satisfacció del client", es: "Satisfacción del cliente" }, text: { ca: "Confiança construïda servei a servei.", es: "Confianza construida servicio a servicio." }, longText: { ca: "La satisfacció del client és l'eix central de la nostra activitat. Treballem per generar una relació de confiança sòlida i duradora amb cada empresa, oferint solucions a mida, adaptades a les necessitats reals de cada client.", es: "La satisfacción del cliente es el eje central de nuestra actividad. Trabajamos para generar una relación de confianza sólida y duradera con cada empresa, ofreciendo soluciones a medida, adaptadas a las necesidades reales de cada cliente." }, link: "/metode-netgar", linkText: { ca: "Com treballem", es: "Cómo trabajamos" } },
  { icon: Leaf, title: { ca: "Medi ambient", es: "Medio ambiente" }, text: { ca: "Reduïm l'impacte de cada activitat.", es: "Reducimos el impacto de cada actividad." }, longText: { ca: "El compromís amb el medi ambient forma part essencial de la nostra manera d'entendre el negoci. Treballem per minimitzar l'impacte ambiental de la nostra activitat, incorporant pràctiques i processos més sostenibles en tots els nostres serveis.", es: "El compromiso con el medio ambiente forma parte esencial de nuestra forma de entender el negocio. Trabajamos para minimizar el impacto ambiental de nuestra actividad, incorporando prácticas y procesos más sostenibles en todos nuestros servicios." }, link: "/sostenibilitat", linkText: { ca: "Veure Sostenibilitat", es: "Ver Sostenibilidad" } },
  { icon: Users, title: { ca: "Persones", es: "Personas" }, text: { ca: "El motor que fa possible Netgar.", es: "El motor que hace posible Netgar." }, longText: { ca: "Finalment, les persones —tant els nostres treballadors com els nostres clients— són el veritable motor de Netgar. Apostem pel desenvolupament professional del nostre equip humà i per un entorn de treball segur i respectuós.", es: "Finalmente, las personas —tanto nuestros trabajadores como nuestros clientes— son el verdadero motor de Netgar. Apostamos por el desarrollo profesional de nuestro equipo humano y por un entorno de trabajo seguro y respetuoso." }, link: "/qui-som", linkText: { ca: "Coneix l'equip", es: "Conoce al equipo" } },
];

function ChapterMarker({ number, label }: { number: string; label: string }) {
  return <div className="chapter-marker"><span>{number}</span><p>{label}</p></div>;
}

export function TeamPage() {
  const { lang } = useLanguage();
  const copy = <T extends Bilingual>(value: T) => value[lang];

  return <>
    <section className="team-hero">
      <div className="home-shell relative z-10 grid gap-10 py-20 md:grid-cols-12 md:py-28 lg:py-36">
        <Reveal className="md:col-span-10 lg:col-span-9">
          <p className="section-kicker">Netgar · {lang === "ca" ? "Des de 1996" : "Desde 1996"}</p>
          <h1 className="page-title team-hero-title mt-8">{lang === "ca" ? "Una empresa que creix amb les persones." : "Una empresa que crece con las personas."}</h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground md:ml-auto md:text-xl">{lang === "ca" ? "Tres dècades d'ofici, proximitat i evolució constant. Aquesta és la història de l'equip que fa possible Netgar." : "Tres décadas de oficio, proximidad y evolución constante. Esta es la historia del equipo que hace posible Netgar."}</p>
        </Reveal>
      </div>
      <figure className="team-hero-media"><img src={equipGrup.url} alt={lang === "ca" ? "L'equip de Netgar en un retrat de grup davant d'un fons blanc" : "El equipo de Netgar en un retrato de grupo ante un fondo blanco"} width={1920} height={1280} loading="lazy" /></figure>
    </section>

    <section className="border-t border-border bg-surface py-24 md:py-32">
      <div className="home-shell">
        <ChapterMarker number="01" label={lang === "ca" ? "La nostra història" : "Nuestra historia"} />
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7"><h2 className="section-title">{lang === "ca" ? "La nostra història" : "Nuestra historia"}</h2></Reveal>
          <Reveal delay={100} className="md:col-span-4 md:col-start-9"><p className="text-base leading-7 text-muted-foreground">{lang === "ca" ? "Una trajectòria construïda des de l'esforç personal fins a una organització de més de cent professionals." : "Una trayectoria construida desde el esfuerzo personal hasta una organización de más de cien profesionales."}</p></Reveal>
        </div>

        <div className="history-image-pair mt-10 md:mt-14">
          <Reveal className="history-image history-image-primary"><img src={seuFacana.url} alt={lang === "ca" ? "Façana de la seu de Netgar Neteges Garrotxa amb entrada de vidre, rètol corporatiu i porta blanca de garatge" : "Fachada de la sede de Netgar Limpiezas Garrotxa con entrada acristalada, rótulo corporativo y puerta blanca de garaje"} width={1920} height={1440} loading="lazy" /></Reveal>
          <Reveal delay={120} className="history-image history-image-secondary"><img src={operariaTerra.url} alt={lang === "ca" ? "Treballadora de Netgar amb uniforme corporatiu utilitzant una màquina rotativa abrillantadora en un magatzem de neteja professional" : "Trabajadora de Netgar con uniforme corporativo manejando una máquina rotativa abrillantadora en un almacén de limpieza profesional"} width={421} height={603} loading="lazy" /></Reveal>
        </div>

        <div className="history-timeline mt-14 md:mt-20">
          {historyChapters.map((chapter, index) => <Reveal key={chapter.date} delay={index * 60} className="history-entry">
            <div className="history-date">{chapter.date}</div>
            <div className="history-entry-title"><h3>{copy(chapter.title)}</h3></div>
            {chapter.image && <div className="history-entry-image"><img src={chapter.image.src} alt={copy(chapter.image.alt)} width={chapter.image.width} height={chapter.image.height} loading="lazy" /></div>}
            <div className="history-entry-body space-y-6">{chapter.paragraphs.map((paragraph) => <p key={paragraph.ca}>{copy(paragraph)}</p>)}</div>
          </Reveal>)}
        </div>

      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="home-shell">
        <ChapterMarker number="02" label={lang === "ca" ? "Les persones" : "Las personas"} />
        <Reveal className="mt-16 grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7"><h2 className="section-title">{lang === "ca" ? "L'equip" : "El equipo"}</h2></div>
          <p className="max-w-lg text-lg leading-8 text-muted-foreground md:col-span-4 md:col-start-9">{lang === "ca" ? "L'equip d'oficines coordina, acompanya i dona suport a cada servei perquè tot funcioni amb rigor i proximitat." : "El equipo de oficinas coordina, acompaña y presta apoyo a cada servicio para que todo funcione con rigor y proximidad."}</p>
        </Reveal>
        <div className="direction-grid mt-16 md:mt-20">
          {directionSlots.map((person, index) => <TeamCard key={`${person.role.ca}-${index}`} person={person} lang={lang} delay={index * 70} />)}
        </div>
        <div className="direction-row mt-14 md:mt-16">
          {directionPairSlots.map((person, index) => <TeamCard key={`${person.name}-${index}`} person={person} lang={lang} delay={directionSlots.length * 70 + index * 70} />)}
        </div>
      </div>
    </section>

    <section className="vision-section py-24 md:py-32">
      <div className="home-shell">
        <ChapterMarker number="03" label={lang === "ca" ? "Cap al futur" : "Hacia el futuro"} />
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-5"><p className="section-kicker">{lang === "ca" ? "Qualitat · Entorn · Innovació" : "Calidad · Entorno · Innovación"}</p><h2 className="section-title mt-7">{lang === "ca" ? "Visió" : "Visión"}</h2></Reveal>
          <Reveal delay={100} className="md:col-span-6 md:col-start-7"><p className="vision-lead">{lang === "ca" ? "A Netgar, la nostra visió es fonamenta en quatre pilars que orienten cadascuna de les nostres decisions i accions: la millora contínua, la satisfacció del client, el respecte pel medi ambient i les persones." : "En Netgar, nuestra visión se fundamenta en cuatro pilares que orientan cada una de nuestras decisiones y acciones: la mejora continua, la satisfacción del cliente, el respeto por el medio ambiente y las personas."}</p></Reveal>
        </div>
        <div className="vision-pillars mt-12 md:mt-16">
          {pillars.map(({ icon: Icon, title, text, longText, link, linkText }, index) => (
            <Reveal key={title.ca} delay={index * 70}>
              <Link to={link} className="vision-pillar group">
                <span className="vision-pillar-index">0{index + 1}</span>
                <Icon aria-hidden="true" className="vision-pillar-icon" />
                <h3>{copy(title)}</h3>
                <p className="vision-pillar-lead">{copy(text)}</p>
                <p className="vision-pillar-body">{copy(longText)}</p>
                <span className="vision-pillar-cta">{copy(linkText)} <ArrowRight aria-hidden="true" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="pb-24 md:pb-32"><div className="home-shell"><Reveal className="iso-panel iso-panel-violet"><div className="iso-seal" aria-hidden="true"><FileText className="size-16 text-primary" /></div><div className="iso-copy"><p className="section-kicker">{lang === "ca" ? "Compromís documentat" : "Compromiso documentado"}</p><h2>{lang === "ca" ? "Política de Netgar" : "Política de Netgar"}</h2><p>{lang === "ca" ? "Els quatre pilars de la nostra visió es concreten en una política signada per la direcció, que guia la nostra gestió de la qualitat i del medi ambient." : "Los cuatro pilares de nuestra visión se concretan en una política firmada por la dirección, que guía nuestra gestión de la calidad y del medio ambiente."}</p><a className="iso-download" href={politica.url} download="Netgar-Politica-Qualitat-Medi-Ambient.pdf" target="_blank" rel="noopener noreferrer"><Download aria-hidden="true" />{lang === "ca" ? "Descarrega la política (PDF)" : "Descarga la política (PDF)"}</a></div></Reveal></div></section>
    <PageCta />
  </>;
}
