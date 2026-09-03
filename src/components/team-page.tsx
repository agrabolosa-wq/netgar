import { ArrowRight, ImagePlus, Leaf, RefreshCw, ShieldCheck, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { useLanguage, type Language } from "@/lib/i18n";
import history1996 from "@/assets/netgar-history-1996.jpg.asset.json";
import historyGrowth from "@/assets/netgar-history-growth.jpg.asset.json";
import visionImage from "@/assets/netgar-vision.jpg.asset.json";

type Bilingual = Record<Language, string>;

const historyChapters: { date: string; title: Bilingual; paragraphs: Bilingual[] }[] = [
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

const teamSlots = [
  { name: "Nom i cognoms", role: { ca: "Direcció", es: "Dirección" } },
  { name: "Nom i cognoms", role: { ca: "Coordinació de serveis", es: "Coordinación de servicios" } },
  { name: "Nom i cognoms", role: { ca: "Qualitat i medi ambient", es: "Calidad y medio ambiente" } },
  { name: "Nom i cognoms", role: { ca: "Administració", es: "Administración" } },
  { name: "Nom i cognoms", role: { ca: "Persones i PRL", es: "Personas y PRL" } },
  { name: "Nom i cognoms", role: { ca: "Atenció al client", es: "Atención al cliente" } },
  { name: "Nom i cognoms", role: { ca: "Supervisió", es: "Supervisión" } },
  { name: "Nom i cognoms", role: { ca: "Suport operatiu", es: "Apoyo operativo" } },
];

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
      <div className="home-shell grid gap-10 py-20 md:grid-cols-12 md:py-28 lg:py-36">
        <Reveal className="md:col-span-10 lg:col-span-9">
          <p className="section-kicker">Netgar · {lang === "ca" ? "Des de 1996" : "Desde 1996"}</p>
          <h1 className="page-title mt-8">{lang === "ca" ? "Una empresa que creix amb les persones." : "Una empresa que crece con las personas."}</h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground md:ml-auto md:text-xl">{lang === "ca" ? "Tres dècades d'ofici, proximitat i evolució constant. Aquesta és la història de l'equip que fa possible Netgar." : "Tres décadas de oficio, proximidad y evolución constante. Esta es la historia del equipo que hace posible Netgar."}</p>
        </Reveal>
      </div>
    </section>

    <section className="border-t border-border bg-surface py-24 md:py-32">
      <div className="home-shell">
        <ChapterMarker number="01" label={lang === "ca" ? "La nostra història" : "Nuestra historia"} />
        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7"><h2 className="section-title">{lang === "ca" ? "La nostra història" : "Nuestra historia"}</h2></Reveal>
          <Reveal delay={100} className="md:col-span-4 md:col-start-9"><p className="text-base leading-7 text-muted-foreground">{lang === "ca" ? "Una trajectòria construïda des de l'esforç personal fins a una organització de més de cent professionals." : "Una trayectoria construida desde el esfuerzo personal hasta una organización de más de cien profesionales."}</p></Reveal>
        </div>

        <div className="history-image-pair mt-16 md:mt-24">
          <Reveal className="history-image history-image-primary"><img src={history1996.url} alt={lang === "ca" ? "Recreació visual dels inicis de Netgar en la neteja de xemeneies" : "Recreación visual de los inicios de Netgar en la limpieza de chimeneas"} width={1600} height={1072} loading="lazy" /></Reveal>
          <Reveal delay={120} className="history-image history-image-secondary"><img src={historyGrowth.url} alt={lang === "ca" ? "Recreació visual del creixement familiar de Netgar" : "Recreación visual del crecimiento familiar de Netgar"} width={1600} height={1072} loading="lazy" /></Reveal>
        </div>
        <p className="mt-4 text-right text-[11px] uppercase text-muted-foreground">{lang === "ca" ? "Imatges recreades · Arxiu visual Netgar" : "Imágenes recreadas · Archivo visual Netgar"}</p>

        <div className="history-timeline mt-20 md:mt-28">
          {historyChapters.map((chapter, index) => <Reveal key={chapter.date} delay={index * 60} className="history-entry">
            <div className="history-date">{chapter.date}</div>
            <div><h3>{copy(chapter.title)}</h3></div>
            <div className="space-y-6">{chapter.paragraphs.map((paragraph) => <p key={paragraph.ca}>{copy(paragraph)}</p>)}</div>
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
        <div className="team-grid mt-16 md:mt-20">
          {teamSlots.map((person, index) => <Reveal key={index} delay={(index % 4) * 70} className="team-card">
            <div className="team-photo-placeholder"><ImagePlus aria-hidden="true" /><span>{lang === "ca" ? "Afegir retrat" : "Añadir retrato"}</span></div>
            <div className="border-t border-border pt-5"><p className="text-xl font-medium">{person.name}</p><p className="mt-1 text-sm font-semibold text-primary">{copy(person.role)}</p><p className="mt-4 text-sm leading-6 text-muted-foreground">{lang === "ca" ? "Breu descripció de la persona, la seva experiència i la responsabilitat que assumeix dins l'equip." : "Breve descripción de la persona, su experiencia y la responsabilidad que asume dentro del equipo."}</p></div>
          </Reveal>)}
        </div>
        <p className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">{lang === "ca" ? "Fitxes preparades per incorporar els retrats, noms, càrrecs i descripcions definitius." : "Fichas preparadas para incorporar los retratos, nombres, cargos y descripciones definitivos."}</p>
      </div>
    </section>

    <section className="vision-section py-24 md:py-32">
      <div className="home-shell">
        <ChapterMarker number="03" label={lang === "ca" ? "Cap al futur" : "Hacia el futuro"} />
        <div className="mt-16 grid gap-12 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-5"><p className="section-kicker">{lang === "ca" ? "Qualitat · Entorn · Innovació" : "Calidad · Entorno · Innovación"}</p><h2 className="section-title mt-7">{lang === "ca" ? "Visió" : "Visión"}</h2></Reveal>
          <Reveal delay={100} className="md:col-span-6 md:col-start-7"><p className="vision-lead">{lang === "ca" ? "A Netgar, la nostra visió es fonamenta en quatre pilars que orienten cadascuna de les nostres decisions i accions: la millora contínua, la satisfacció del client, el respecte pel medi ambient i les persones." : "En Netgar, nuestra visión se fundamenta en cuatro pilares que orientan cada una de nuestras decisiones y acciones: la mejora continua, la satisfacción del cliente, el respeto por el medio ambiente y las personas."}</p></Reveal>
        </div>
        <Reveal className="vision-media mt-16 md:mt-20"><img src={visionImage.url} alt={lang === "ca" ? "Espai professional net amb tecnologia discreta i vegetació integrada" : "Espacio profesional limpio con tecnología discreta y vegetación integrada"} width={1600} height={1072} loading="lazy" /></Reveal>

        <div className="vision-pillars mt-8">
          {pillars.map(({ icon: Icon, title, text }, index) => <Reveal key={title.ca} delay={index * 70} className="vision-pillar"><Icon aria-hidden="true"/><span className="vision-pillar-index">0{index + 1}</span><h3>{copy(title)}</h3><p>{copy(text)}</p></Reveal>)}
        </div>

        <div className="vision-copy mt-20 md:mt-28">
          <Reveal className="vision-copy-block"><span>01</span><p>{lang === "ca" ? "Aspirem a ser una empresa de referència en el sector de la neteja professional, apostant de manera constant per la millora contínua dels nostres processos, serveis i equips de treball, amb l'objectiu d'oferir sempre el millor resultat possible a cada client." : "Aspiramos a ser una empresa de referencia en el sector de la limpieza profesional, apostando de forma constante por la mejora continua de nuestros procesos, servicios y equipos de trabajo, con el objetivo de ofrecer siempre el mejor resultado posible a cada cliente."}</p></Reveal>
          <Reveal delay={70} className="vision-copy-block"><span>02</span><p>{lang === "ca" ? <>La satisfacció del client és l'eix central de la nostra activitat. Treballem per generar una relació de <strong>confiança</strong> sòlida i duradora amb cada empresa, oferint <strong>solucions a mida</strong>, adaptades a les necessitats reals de cada client, i no solucions estàndard. Aquesta manera de treballar ens permet aportar la <strong>tranquil·litat</strong> de saber que la neteja de les seves instal·lacions està en bones mans, amb el rigor, la discreció i la professionalitat que ens caracteritzen.</> : <>La satisfacción del cliente es el eje central de nuestra actividad. Trabajamos para generar una relación de <strong>confianza</strong> sólida y duradera con cada empresa, ofreciendo <strong>soluciones a medida</strong>, adaptadas a las necesidades reales de cada cliente, y no soluciones estándar. Esta forma de trabajar nos permite aportar la <strong>tranquilidad</strong> de saber que la limpieza de sus instalaciones está en buenas manos, con el rigor, la discreción y la profesionalidad que nos caracterizan.</>}</p></Reveal>
          <Reveal delay={140} className="vision-copy-block"><span>03</span><p>{lang === "ca" ? "El compromís amb el medi ambient forma part essencial de la nostra manera d'entendre el negoci. Treballem per minimitzar l'impacte ambiental de la nostra activitat, incorporant pràctiques i processos més sostenibles en tots els nostres serveis." : "El compromiso con el medio ambiente forma parte esencial de nuestra forma de entender el negocio. Trabajamos para minimizar el impacto ambiental de nuestra actividad, incorporando prácticas y procesos más sostenibles en todos nuestros servicios."}</p></Reveal>
          <Reveal delay={210} className="vision-copy-block"><span>04</span><p>{lang === "ca" ? "Finalment, les persones —tant els nostres treballadors com els nostres clients— són el veritable motor de Netgar. Apostem pel desenvolupament professional del nostre equip humà i per un entorn de treball segur i respectuós, convençuts que és el compromís de les persones el que fa possible la confiança i la tranquil·litat que oferim en cada servei." : "Finalmente, las personas —tanto nuestros trabajadores como nuestros clientes— son el verdadero motor de Netgar. Apostamos por el desarrollo profesional de nuestro equipo humano y por un entorno de trabajo seguro y respetuoso, convencidos de que es el compromiso de las personas lo que hace posible la confianza y la tranquilidad que ofrecemos en cada servicio."}</p></Reveal>
        </div>
      </div>
    </section>

    <PageCta />
  </>;
}