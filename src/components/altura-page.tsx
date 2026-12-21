import { ArrowUpRight, CalendarClock, Check, GraduationCap, HardHat, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageCta } from "@/components/page-cta";
import { Reveal } from "@/components/reveal";
import { AmbientDecor, DrawLine } from "@/components/ambient-decor";
import { useLanguage, t, type Language } from "@/lib/i18n";

type B = Record<Language, string>;

const IMG_HERO = "/media/real/netgar-altura-cistelles.jpg";
const IMG_MACHINE = "/media/real/netgar-altura-brac-ploma.jpg";
const IMG_SAFETY = "/media/real/netgar-altura-operari-arnes.jpg";

const highlights: { icon: typeof HardHat; value: B; label: B }[] = [
  { icon: HardHat, value: { ca: "Grues i plataformes", es: "Grúas y plataformas" }, label: { ca: "Braços ploma, plataformes elevadores i grues segons l'alçada i l'accés.", es: "Brazos pluma, plataformas elevadoras y grúas según la altura y el acceso." } },
  { icon: ShieldCheck, value: { ca: "Seguretat i CAE", es: "Seguridad y CAE" }, label: { ca: "EPIs, arnesos i coordinació d'activitats empresarials abans d'entrar.", es: "EPIs, arneses y coordinación de actividades empresariales antes de entrar." } },
  { icon: GraduationCap, value: { ca: "Personal format", es: "Personal formado" }, label: { ca: "Formació específica en treballs en altura i maneig de plataformes.", es: "Formación específica en trabajos en altura y manejo de plataformas." } },
  { icon: CalendarClock, value: { ca: "Al teu horari", es: "A tu horario" }, label: { ca: "Matins, tardes, nits o caps de setmana: quan menys molesti.", es: "Mañanas, tardes, noches o fines de semana: cuando menos moleste." } },
];

const machines: { title: B; text: B }[] = [
  { title: { ca: "Braços ploma", es: "Brazos pluma" }, text: { ca: "Plataformes articulades i telescòpiques que salven obstacles i arriben a punts allunyats de la base: marquesines, voladissos i façanes amb entrants.", es: "Plataformas articuladas y telescópicas que salvan obstáculos y llegan a puntos alejados de la base: marquesinas, voladizos y fachadas con entrantes." } },
  { title: { ca: "Plataformes elevadores", es: "Plataformas elevadoras" }, text: { ca: "Per treballar de manera estable i continuada sobre grans superfícies verticals, interiors o exteriors.", es: "Para trabajar de forma estable y continuada sobre grandes superficies verticales, interiores o exteriores." } },
  { title: { ca: "Grues", es: "Grúas" }, text: { ca: "Per a les alçades més grans o quan l'accés des del terra no permet arribar-hi amb una plataforma.", es: "Para las mayores alturas o cuando el acceso desde el suelo no permite llegar con una plataforma." } },
];

const safety: { title: B; text: B }[] = [
  { title: { ca: "EPIs i arnesos", es: "EPIs y arneses" }, text: { ca: "Arnès anticaigudes ancorat a la cistella, casc i equips de protecció adequats a cada tasca.", es: "Arnés anticaídas anclado a la cesta, casco y equipos de protección adecuados a cada tarea." } },
  { title: { ca: "Avaluació de riscos", es: "Evaluación de riesgos" }, text: { ca: "Abans de començar estudiem l'alçada, el terreny, el vent i l'entorn, i fixem un pla de treball.", es: "Antes de empezar estudiamos la altura, el terreno, el viento y el entorno, y fijamos un plan de trabajo." } },
  { title: { ca: "Coordinació d'activitats (CAE)", es: "Coordinación de actividades (CAE)" }, text: { ca: "Lliurem la documentació de l'equip i de la maquinària, i ens coordinem amb el teu servei de prevenció i amb les altres empreses presents.", es: "Entregamos la documentación del equipo y de la maquinaria, y nos coordinamos con tu servicio de prevención y con las demás empresas presentes." } },
  { title: { ca: "Zona senyalitzada", es: "Zona señalizada" }, text: { ca: "Abalisem l'àrea de treball perquè l'activitat de sota pugui continuar amb seguretat.", es: "Balizamos el área de trabajo para que la actividad de debajo pueda continuar con seguridad." } },
];

const surfaces: { title: B; text: B }[] = [
  { title: { ca: "Façanes", es: "Fachadas" }, text: { ca: "Panell, composite, obra vista i tancaments de naus i edificis.", es: "Panel, composite, obra vista y cerramientos de naves y edificios." } },
  { title: { ca: "Vidres i murs cortina", es: "Cristales y muros cortina" }, text: { ca: "Vidre exterior a qualsevol alçada, amb un acabat net i sense marques.", es: "Cristal exterior a cualquier altura, con un acabado limpio y sin marcas." } },
  { title: { ca: "Murs i parets", es: "Muros y paredes" }, text: { ca: "Murs exteriors i paraments verticals amb brutícia acumulada, pols o floridura.", es: "Muros exteriores y paramentos verticales con suciedad acumulada, polvo o moho." } },
  { title: { ca: "Rètols i marquesines", es: "Rótulos y marquesinas" }, text: { ca: "Elements de façana, rètols corporatius, voladissos i marquesines.", es: "Elementos de fachada, rótulos corporativos, voladizos y marquesinas." } },
  { title: { ca: "Naus i estructures", es: "Naves y estructuras" }, text: { ca: "Bigues, conduccions i lluminàries en naus i espais de gran alçada.", es: "Vigas, conducciones y luminarias en naves y espacios de gran altura." } },
  { title: { ca: "Cobertes i lluernaris", es: "Cubiertas y lucernarios" }, text: { ca: "Claraboies, lluernaris i canals de difícil accés.", es: "Claraboyas, lucernarios y canales de difícil acceso." } },
];

const gallery: { src: string; alt: B }[] = [
  { src: "/media/real/netgar-altura-facana-vidre.jpg", alt: { ca: "Braç ploma articulat amb dos operaris de Netgar netejant la façana de vidre d'un edifici d'oficines", es: "Brazo pluma articulado con dos operarios de Netgar limpiando la fachada de cristal de un edificio de oficinas" } },
  { src: "/media/real/netgar-altura-mur-cortina.jpg", alt: { ca: "Neteja d'un mur cortina: un operari a la cistella de la plataforma i un altre, amb arnès, repassant els vidres de la planta baixa", es: "Limpieza de un muro cortina: un operario en la cesta de la plataforma y otro, con arnés, repasando los cristales de la planta baja" } },
  { src: "/media/real/netgar-altura-vidres-torre.jpg", alt: { ca: "Operari de Netgar netejant una franja vertical de vidres des de la cistella d'un braç ploma", es: "Operario de Netgar limpiando una franja vertical de cristales desde la cesta de un brazo pluma" } },
];

const steps: { title: B; text: B }[] = [
  { title: { ca: "Visita i mesurament", es: "Visita y medición" }, text: { ca: "Veiem l'edifici, l'alçada, els accessos i l'espai disponible, i triem el mitjà d'elevació adequat.", es: "Vemos el edificio, la altura, los accesos y el espacio disponible, y elegimos el medio de elevación adecuado." } },
  { title: { ca: "Pla de treball i CAE", es: "Plan de trabajo y CAE" }, text: { ca: "Avaluem els riscos, acordem l'horari i tanquem la coordinació d'activitats empresarials amb el teu equip.", es: "Evaluamos los riesgos, acordamos el horario y cerramos la coordinación de actividades empresariales con tu equipo." } },
  { title: { ca: "Execució", es: "Ejecución" }, text: { ca: "Equip mínim de dues persones, zona senyalitzada i supervisió durant tota la intervenció.", es: "Equipo mínimo de dos personas, zona señalizada y supervisión durante toda la intervención." } },
  { title: { ca: "Revisió i lliurament", es: "Revisión y entrega" }, text: { ca: "Revisem el resultat amb tu i, si cal, programem les properes neteges.", es: "Revisamos el resultado contigo y, si hace falta, programamos las próximas limpiezas." } },
];

function CheckList({ items, lang }: { items: { title: B; text: B }[]; lang: Language }) {
  return (
    <ul className="mt-10 space-y-7">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-4">
          <Check className="mt-1 size-4 flex-none text-primary" aria-hidden="true" />
          <div>
            <h3 className="title-xs">{t(item.title, lang)}</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function AlturaPage() {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return (
    <>
      <section className="content-hero relative overflow-hidden">
        <AmbientDecor />
        <div className="home-shell relative z-10 grid gap-12 py-20 md:grid-cols-12 md:py-28 lg:py-32">
          <Reveal className="md:col-span-7">
            <p className="section-kicker">{ca ? "Serveis tècnics · Treballs en altura" : "Servicios técnicos · Trabajos en altura"}</p>
            <DrawLine className="mt-2 max-w-[14rem]" />
            <h1 className="page-title mt-4">{ca ? "Arribem on no arriba una escala." : "Llegamos donde no llega una escalera."}</h1>
            <p className="mt-9 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">
              {ca
                ? "Netegem façanes, vidres i murs a qualsevol alçada amb grues, braços ploma i plataformes elevadores. Amb personal format, equips de protecció i la coordinació d'activitats empresarials en regla, i a l'horari que millor et vagi."
                : "Limpiamos fachadas, cristales y muros a cualquier altura con grúas, brazos pluma y plataformas elevadoras. Con personal formado, equipos de protección y la coordinación de actividades empresariales en regla, y en el horario que mejor te vaya."}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="editorial" size="lg">
                <Link to="/contacte" hash="sollicitud-visita">
                  {ca ? "Sol·licita una visita tècnica" : "Solicita una visita técnica"}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:pt-14">
            <div className="content-hero-media">
              <img src={IMG_HERO} alt={ca ? "Dos operaris de Netgar netejant el mur cortina d'un edifici des de les cistelles de dues plataformes elevadores" : "Dos operarios de Netgar limpiando el muro cortina de un edificio desde las cestas de dos plataformas elevadoras"} width={1205} height={1600} className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="home-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 md:py-14">
          {highlights.map((h, i) => (
            <Reveal key={i} delay={i * 60}>
              <h.icon className="size-6 text-primary" aria-hidden="true" />
              <p className="mt-4 text-2xl font-medium text-primary md:text-3xl">{t(h.value, lang)}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t(h.label, lang)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-shell grid gap-12 py-20 md:grid-cols-12 md:items-center md:py-28">
        <Reveal className="md:col-span-5">
          <div className="altura-photo altura-photo-tall">
            <img src={IMG_MACHINE} alt={ca ? "Braç ploma desplegat davant de la façana de vidre d'un edifici d'oficines, amb un operari netejant des de la cistella" : "Brazo pluma desplegado ante la fachada de cristal de un edificio de oficinas, con un operario limpiando desde la cesta"} width={1205} height={1600} loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={100} className="md:col-span-6 md:col-start-7">
          <p className="section-kicker">{ca ? "Mitjans d'elevació" : "Medios de elevación"}</p>
          <h2 className="title-md mt-3">{ca ? "La màquina adequada per a cada alçada." : "La máquina adecuada para cada altura."}</h2>
          <p className="mt-5 leading-7 text-muted-foreground">
            {ca
              ? "Escollim el mitjà després de veure l'edifici: l'alçada, els accessos, el tipus de terreny i l'espai que hi ha per treballar."
              : "Elegimos el medio después de ver el edificio: la altura, los accesos, el tipo de terreno y el espacio que hay para trabajar."}
          </p>
          <CheckList items={machines} lang={lang} />
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="home-shell py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-12 md:items-start">
            <Reveal className="md:col-span-6">
              <p className="section-kicker">{ca ? "Seguretat" : "Seguridad"}</p>
              <h2 className="title-md mt-3">{ca ? "Sense seguretat no hi ha servei." : "Sin seguridad no hay servicio."}</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                {ca
                  ? "Cada intervenció en altura comença abans d'enlairar la plataforma: protecció individual, pla de treball i la coordinació d'activitats empresarials (CAE) tancada amb el teu equip."
                  : "Cada intervención en altura empieza antes de elevar la plataforma: protección individual, plan de trabajo y la coordinación de actividades empresariales (CAE) cerrada con tu equipo."}
              </p>
              <CheckList items={safety} lang={lang} />
            </Reveal>
            <Reveal delay={100} className="md:col-span-5 md:col-start-8 md:sticky md:top-28">
              <div className="altura-photo altura-photo-wide">
                <img src={IMG_SAFETY} alt={ca ? "Operari de Netgar amb casc i arnès anticaigudes preparant-se per pujar a la plataforma elevadora" : "Operario de Netgar con casco y arnés anticaídas preparándose para subir a la plataforma elevadora"} width={1600} height={1066} loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="home-shell grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <Reveal className="altura-card">
          <GraduationCap className="size-7 text-primary" aria-hidden="true" />
          <h2 className="title-sm mt-6">{ca ? "Personal amb la formació adequada" : "Personal con la formación adecuada"}</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            {ca
              ? "Qui puja a la plataforma té formació específica en treballs en altura, en l'ús d'equips anticaigudes i en el maneig de plataformes elevadores. Treballem sempre en equips mínims de dues persones."
              : "Quien sube a la plataforma tiene formación específica en trabajos en altura, en el uso de equipos anticaídas y en el manejo de plataformas elevadoras. Trabajamos siempre en equipos mínimos de dos personas."}
          </p>
        </Reveal>
        <Reveal delay={100} className="altura-card">
          <CalendarClock className="size-7 text-primary" aria-hidden="true" />
          <h2 className="title-sm mt-6">{ca ? "Ens adaptem al teu horari" : "Nos adaptamos a tu horario"}</h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            {ca
              ? "Planifiquem la intervenció quan menys afecti la teva activitat: a primera hora, a la nit, en caps de setmana o en períodes de tancament. Servei puntual o periòdic, segons el que necessitis."
              : "Planificamos la intervención cuando menos afecte a tu actividad: a primera hora, por la noche, en fines de semana o en periodos de cierre. Servicio puntual o periódico, según lo que necesites."}
          </p>
        </Reveal>
      </section>

      <section className="border-t border-border">
        <div className="home-shell py-20 md:py-28">
          <Reveal>
            <p className="section-kicker">{ca ? "Què netegem" : "Qué limpiamos"}</p>
            <h2 className="title-md mt-3 max-w-3xl">{ca ? "Façanes, vidres, murs i tot el que queda lluny de terra." : "Fachadas, cristales, muros y todo lo que queda lejos del suelo."}</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {surfaces.map((item, i) => (
              <Reveal key={i} delay={i * 60} className="border-t border-border pt-6">
                <h3 className="title-xs">{t(item.title, lang)}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{t(item.text, lang)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="home-shell pb-20 md:pb-28">
        <Reveal>
          <p className="section-kicker">{ca ? "Sobre el terreny" : "Sobre el terreno"}</p>
          <h2 className="title-md mt-3 max-w-3xl">{ca ? "Així treballa el nostre equip en altura." : "Así trabaja nuestro equipo en altura."}</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {gallery.map((photo, i) => (
            <Reveal key={photo.src} delay={i * 80} className="altura-photo altura-photo-tall">
              <img src={photo.src} alt={t(photo.alt, lang)} width={1205} height={1600} loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="home-shell py-20 md:py-28">
          <Reveal>
            <p className="section-kicker">{ca ? "Com treballem" : "Cómo trabajamos"}</p>
          </Reveal>
          <div className="mt-10 divide-y divide-border">
            {steps.map((step, i) => (
              <Reveal key={i} delay={i * 60} className="grid gap-6 py-10 md:grid-cols-12 md:items-start">
                <span className="text-sm font-semibold text-primary md:col-span-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="title-md md:col-span-4">{t(step.title, lang)}</h3>
                <p className="max-w-xl leading-7 text-muted-foreground md:col-span-5 md:col-start-8">{t(step.text, lang)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PageCta />
    </>
  );
}
