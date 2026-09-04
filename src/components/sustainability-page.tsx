import {
  BarChart3,
  Download,
  FlaskConical,
  Droplets,
  Leaf,
  Recycle,
  Route,
  ScrollText,
  Sprout,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { useLanguage, type Language } from "@/lib/i18n";
import heroImage from "@/assets/netgar-sustainability-cleaning-hero-morado.jpg";
import purposeImage from "@/assets/netgar-sustainability-purpose-facility.jpg";
import isoSeal from "@/assets/iso-14001-seal-transparent.png.asset.json";
import certificateCa from "@/assets/iso-14001-ca.pdf.asset.json";
import certificateEs from "@/assets/iso-14001-es.pdf.asset.json";

type Bilingual = Record<Language, string>;

const certification: Bilingual = {
  ca: "L'any 2026 vam obtenir la certificació ISO 14001, el estàndard internacional de gestió ambiental. Aquesta certificació reconeix el nostre compromís amb la millora contínua, el control dels impactes ambientals de la nostra activitat i el compliment dels requisits legals en matèria de medi ambient.",
  es: "En el año 2026 obtuvimos la certificación ISO 14001, el estándar internacional de gestión ambiental. Esta certificación reconoce nuestro compromiso con la mejora continua, el control de los impactos ambientales de nuestra actividad y el cumplimiento de los requisitos legales en materia de medio ambiente.",
};

const purpose: Bilingual = {
  ca: "A Netgar entenem que la cura pel medi ambient no és un afegit al nostre servei, sinó una part essencial de la manera com el prestem. Cada decisió operativa, des de la selecció de productes fins a la planificació de les rutes de treball, es pren tenint en compte el seu impacte ambiental, amb l'objectiu de reduir-lo de manera constant sense renunciar mai a l'exigència i la qualitat que ens caracteritzen.",
  es: "En Netgar entendemos que el cuidado del medio ambiente no es un añadido a nuestro servicio, sino una parte esencial de la forma en que lo prestamos. Cada decisión operativa, desde la selección de productos hasta la planificación de las rutas de trabajo, se toma teniendo en cuenta su impacto ambiental, con el objetivo de reducirlo de forma constante sin renunciar nunca a la exigencia y la calidad que nos caracterizan.",
};

const impacts: { icon: typeof Leaf; title: Bilingual; text: Bilingual }[] = [
  {
    icon: FlaskConical,
    title: { ca: "Selecció responsable de productes", es: "Selección responsable de productos" },
    text: {
      ca: "Seleccionem els nostres productes de neteja tenint en compte el seu impacte ambiental, mitjançant una anàlisi ambiental específica. Oferim solucions respectuoses amb el medi ambient i treballem amb proveïdors que ofereixen productes i materials biodegradables, reciclables i amb etiquetes ecològiques com l'Ecolabel.",
      es: "Seleccionamos nuestros productos de limpieza teniendo en cuenta su impacto ambiental, mediante un análisis ambiental específico. Ofrecemos soluciones respetuosas con el medio ambiente y trabajamos con proveedores que ofrecen productos y materiales biodegradables, reciclables y con etiquetas ecológicas como la Ecolabel.",
    },
  },
  {
    icon: Droplets,
    title: { ca: "Control de dosificacions", es: "Control de dosificaciones" },
    text: {
      ca: "Respectem i controlem de manera rigorosa les dosificacions dels nostres productes, i utilitzem envasos amb dosificadors incorporats per reduir-ne el consum i minimitzar l'impacte ambiental associat a cada servei.",
      es: "Respetamos y controlamos de manera rigurosa las dosificaciones de nuestros productos, y utilizamos envases con dosificadores incorporados para reducir su consumo y minimizar el impacto ambiental asociado a cada servicio.",
    },
  },
  {
    icon: ScrollText,
    title: { ca: "Protocols i formació ambiental", es: "Protocolos y formación ambiental" },
    text: {
      ca: "Disposem de protocols i instruccions d'actuació davant de vessaments, reciclatge i altres bones pràctiques ambientals. Formem tot el nostre personal en aquestes eines perquè sàpiga com actuar correctament en cada situació.",
      es: "Disponemos de protocolos e instrucciones de actuación ante derrames, reciclaje y otras buenas prácticas ambientales. Formamos a todo nuestro personal en estas herramientas para que sepa cómo actuar correctamente en cada situación.",
    },
  },
  {
    icon: Recycle,
    title: { ca: "Gestió de residus i traçabilitat", es: "Gestión de residuos y trazabilidad" },
    text: {
      ca: "Gestionem els residus a través de gestors autoritzats segons la seva tipologia, garantint que cadascun es tracta correctament. A més, la mateixa empresa s'encarrega de la recollida dels envases de Netgar per gestionar-los internament, alliberant el personal d'aquesta responsabilitat i reduint el marge d'error.",
      es: "Gestionamos los residuos a través de gestores autorizados según su tipología, garantizando que cada uno se trate correctamente. Además, la propia empresa se encarga de la recogida de los envases de Netgar para gestionarlos internamente, liberando al personal de esta responsabilidad y reduciendo el margen de error.",
    },
  },
  {
    icon: BarChart3,
    title: { ca: "Control de consums i impactes", es: "Control de consumos e impactos" },
    text: {
      ca: "Treballem amb controls ambientals que ens permeten monitoritzar els consums, la generació i gestió de residus, i les rutes de treball i, per tant, les emissions de CO2 associades. Això ens permet controlar l'impacte ambiental de cada servei i prendre decisions per mitigar-lo de manera contínua.",
      es: "Trabajamos con controles ambientales que nos permiten monitorizar los consumos, la generación y gestión de residuos, y las rutas de trabajo y, por tanto, las emisiones de CO2 asociadas. Esto nos permite controlar el impacto ambiental de cada servicio y tomar decisiones para mitigarlo de forma continua.",
    },
  },
];

export function SustainabilityPage() {
  const { lang } = useLanguage();
  const copy = (value: Bilingual) => value[lang];

  return <>
    <section className="sustainability-hero">
      <div className="home-shell grid gap-14 py-20 md:grid-cols-12 md:items-center md:py-28 lg:py-36">
        <Reveal className="md:col-span-8 lg:col-span-8">
          <p className="section-kicker">Netgar · ISO 14001</p>
          <h1 className="page-title mt-8">{lang === "ca" ? "La mateixa exigència, amb menys impacte." : "La misma exigencia, con menos impacto."}</h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">{lang === "ca" ? "A Netgar, la sostenibilitat forma part de la manera com entenem la neteja professional." : "En Netgar, la sostenibilidad forma parte de nuestra manera de entender la limpieza profesional."}</p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-4 lg:col-span-3 lg:col-start-10">
          <figure className="sustainability-hero-image">
            <img src={heroImage} alt={lang === "ca" ? "Professional de Netgar netejant un espai de treball amb productes sostenibles i llum natural" : "Profesional de Netgar limpiando un espacio de trabajo con productos sostenibles y luz natural"} width={1024} height={1280} fetchPriority="high" />
            <span aria-hidden="true"><Leaf /></span>
          </figure>
        </Reveal>
      </div>
    </section>

    <section className="pb-24 md:pb-32">
      <div className="home-shell">
        <Reveal className="iso-panel iso-panel-violet">
          <div className="iso-seal">
            <img src={isoSeal.url} alt={lang === "ca" ? "Segell oficial ISO 14001 System Certification SGS" : "Sello oficial ISO 14001 System Certification SGS"} width={960} height={937} loading="lazy" />
          </div>
          <div className="iso-copy">
            <p className="section-kicker">{lang === "ca" ? "Gestió ambiental certificada" : "Gestión ambiental certificada"}</p>
            <h2>{lang === "ca" ? "Certificació ISO 14001" : "Certificación ISO 14001"}</h2>
            <p>{copy(certification)}</p>
            <a
              className="iso-download"
              href={lang === "ca" ? certificateCa.url : certificateEs.url}
              download={lang === "ca" ? "Netgar-ISO-14001-CA.pdf" : "Netgar-ISO-14001-ES.pdf"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download aria-hidden="true" />
              {lang === "ca" ? "Descarrega el certificat (PDF)" : "Descarga el certificado (PDF)"}
            </a>
          </div>
        </Reveal>
      </div>
    </section>

    <div className="environment-divider" aria-hidden="true"><span /><Sprout /><span /></div>

    <section className="purpose-section relative overflow-hidden py-24 md:py-32">
      <AmbientDecor variant="b" />
      <div className="home-shell relative z-10">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="section-kicker">{lang === "ca" ? "Principi d'actuació" : "Principio de actuación"}</p>
          <h2 className="section-title mt-7">{lang === "ca" ? "El nostre propòsit ambiental" : "Nuestro propósito ambiental"}</h2>
          <p className="purpose-copy mt-10">{copy(purpose)}</p>
        </Reveal>
        <Reveal delay={100} className="purpose-media">
          <img src={purposeImage} alt={lang === "ca" ? "Instal·lació neta i lluminosa amb llum natural, plantes i una professional de Netgar fent una neteja sostenible" : "Instalación limpia y luminosa con luz natural, plantas y una profesional de Netgar realizando una limpieza sostenible"} width={1536} height={768} loading="lazy" />
        </Reveal>
      </div>
    </section>

    <section className="environment-actions relative overflow-hidden py-24 md:py-32">
      <AmbientDecor variant="c" />
      <div className="home-shell relative z-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7"><p className="section-kicker">{lang === "ca" ? "Els nostres impactes ambientals" : "Nuestros impactos ambientales"}</p><DrawLine className="max-w-[16rem]" /><h2 className="section-title mt-4">{lang === "ca" ? "Com ho fem possible" : "Cómo lo hacemos posible"}</h2></Reveal>
          <Reveal delay={100} className="md:col-span-4 md:col-start-9"><div className="action-intro"><Route aria-hidden="true"/><p>{lang === "ca" ? "Mesurem, controlem i millorem cada decisió operativa." : "Medimos, controlamos y mejoramos cada decisión operativa."}</p></div></Reveal>
        </div>

        <div className="environment-grid mt-16 md:mt-24">
          {impacts.map(({ icon: Icon, title, text }, index) => <Reveal key={title.ca} delay={(index % 2) * 80} className={`environment-item environment-item-${index + 1}`}>
            <div className="environment-item-top"><span className="environment-icon"><Icon aria-hidden="true" /></span><span className="environment-index">0{index + 1}</span></div>
            <h3>{copy(title)}</h3>
            <p>{copy(text)}</p>
          </Reveal>)}
        </div>
      </div>
    </section>
  </>;
}