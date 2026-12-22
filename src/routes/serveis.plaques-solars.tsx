import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Plaques solars", es: "Servicio complementario · Placas solares" },
  title: { ca: "Plaques netes, més producció i menys desgast.", es: "Placas limpias, más producción y menos desgaste." },
  intro: {
    ca: "Netegem instal·lacions fotovoltaiques en cobertes de naus, edificis i equipaments amb aigua osmotitzada i pèrtigues, sense trepitjar els mòduls i amb tota la seguretat d'un treball en altura.",
    es: "Limpiamos instalaciones fotovoltaicas en cubiertas de naves, edificios y equipamientos con agua osmotizada y pértigas, sin pisar los módulos y con toda la seguridad de un trabajo en altura.",
  },
  hero: { src: "/media/real/netgar-plaques-terrat.jpg", width: 1088, height: 1446, position: "50% 55%", alt: { ca: "Dos operaris amb casc i arnès netejant amb pèrtiga i aigua la coberta d'un edifici", es: "Dos operarios con casco y arnés limpiando con pértiga y agua la cubierta de un edificio" } },
  highlights: [
    { value: { ca: "Més rendiment", es: "Más rendimiento" }, label: { ca: "La brutícia acumulada fa perdre producció cada dia.", es: "La suciedad acumulada hace perder producción cada día." } },
    { value: { ca: "Aigua osmotitzada", es: "Agua osmotizada" }, label: { ca: "Sense calç ni residus: no deixa marques sobre el vidre.", es: "Sin cal ni residuos: no deja marcas sobre el cristal." } },
    { value: { ca: "Sense abrasius", es: "Sin abrasivos" }, label: { ca: "Raspalls que respecten la capa antireflex del mòdul.", es: "Cepillos que respetan la capa antirreflectante del módulo." } },
    { value: { ca: "Treball segur", es: "Trabajo seguro" }, label: { ca: "Arnès, línia de vida i coordinació d'activitats a la coberta.", es: "Arnés, línea de vida y coordinación de actividades en la cubierta." } },
  ],
  featureA: {
    kicker: { ca: "Com netegem", es: "Cómo limpiamos" },
    title: { ca: "Aigua pura i pèrtiga, sense trepitjar ni un mòdul.", es: "Agua pura y pértiga, sin pisar ni un módulo." },
    text: { ca: "Treballem des dels passadissos de la coberta amb pèrtigues telescòpiques i aigua osmotitzada, que s'asseca sense deixar cap rastre.", es: "Trabajamos desde los pasillos de la cubierta con pértigas telescópicas y agua osmotizada, que se seca sin dejar ningún rastro." },
    items: [
      { title: { ca: "Neteja de mòduls", es: "Limpieza de módulos" }, text: { ca: "Pols, pol·len, sals, excrements d'ocell i dipòsits industrials.", es: "Polvo, polen, sales, excrementos de pájaro y depósitos industriales." } },
      { title: { ca: "Hores de baixa radiació", es: "Horas de baja radiación" }, text: { ca: "Netegem a primera hora o a última per protegir els mòduls del xoc tèrmic.", es: "Limpiamos a primera o a última hora para proteger los módulos del choque térmico." } },
      { title: { ca: "Revisió visual", es: "Revisión visual" }, text: { ca: "T'avisem de vidres trencats, connectors solts o vegetació que fa ombra.", es: "Te avisamos de cristales rotos, conectores sueltos o vegetación que da sombra." } },
    ],
  },
  featureB: {
    kicker: { ca: "Seguretat", es: "Seguridad" },
    title: { ca: "Una coberta és un treball en altura.", es: "Una cubierta es un trabajo en altura." },
    text: { ca: "Abans de pujar revisem accessos, punts d'ancoratge i l'estat de la coberta, i tanquem la coordinació d'activitats empresarials amb el teu equip.", es: "Antes de subir revisamos accesos, puntos de anclaje y el estado de la cubierta, y cerramos la coordinación de actividades empresariales con tu equipo." },
    photo: { src: "https://images.pexels.com/photos/12224996/pexels-photo-12224996.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1600, height: 1067, alt: { ca: "Teulades amb plaques solars sota un cel clar", es: "Tejados con placas solares bajo un cielo despejado" } },
    items: [
      { title: { ca: "EPIs i arnesos", es: "EPIs y arneses" }, text: { ca: "Casc, arnès i connexió a línia de vida o ancoratge durant tota la intervenció.", es: "Casco, arnés y conexión a línea de vida o anclaje durante toda la intervención." } },
      { title: { ca: "Coordinació d'activitats (CAE)", es: "Coordinación de actividades (CAE)" }, text: { ca: "Documentació de l'equip lliurada i riscos de la coberta compartits abans d'entrar.", es: "Documentación del equipo entregada y riesgos de la cubierta compartidos antes de entrar." } },
      { title: { ca: "Equip mínim de dues persones", es: "Equipo mínimo de dos personas" }, text: { ca: "Ningú treballa sol a la coberta.", es: "Nadie trabaja solo en la cubierta." } },
    ],
  },
  cards: [
    { title: { ca: "Informe fotogràfic", es: "Informe fotográfico" }, text: { ca: "Fotos abans i després de cada camp, amb data i zona, per justificar el manteniment davant la propietat o l'asseguradora.", es: "Fotos antes y después de cada campo, con fecha y zona, para justificar el mantenimiento ante la propiedad o la aseguradora." } },
    { title: { ca: "Calendari anual", es: "Calendario anual" }, text: { ca: "Una o dues neteges l'any segons l'entorn, la inclinació i el tipus de brutícia. Te les recordem nosaltres.", es: "Una o dos limpiezas al año según el entorno, la inclinación y el tipo de suciedad. Te las recordamos nosotros." } },
  ],
  scope: {
    kicker: { ca: "Què inclou", es: "Qué incluye" },
    title: { ca: "La instal·lació i la coberta que la sosté.", es: "La instalación y la cubierta que la sostiene." },
    items: [
      { title: { ca: "Camps de mòduls", es: "Campos de módulos" }, text: { ca: "Fileres en coberta plana o inclinada.", es: "Filas en cubierta plana o inclinada." } },
      { title: { ca: "Marcs i estructura", es: "Marcos y estructura" }, text: { ca: "Vores on s'acumula la brutícia i el líquen.", es: "Bordes donde se acumulan la suciedad y el liquen." } },
      { title: { ca: "Canals i desguassos", es: "Canales y desagües" }, text: { ca: "Per evitar embassaments a la coberta.", es: "Para evitar encharcamientos en la cubierta." } },
      { title: { ca: "Lluernaris", es: "Lucernarios" }, text: { ca: "Claraboies properes a la instal·lació.", es: "Claraboyas cercanas a la instalación." } },
      { title: { ca: "Revisió visual", es: "Revisión visual" }, text: { ca: "Incidències anotades a l'informe.", es: "Incidencias anotadas en el informe." } },
      { title: { ca: "Informe i calendari", es: "Informe y calendario" }, text: { ca: "Proposta de la propera neteja recomanada.", es: "Propuesta de la próxima limpieza recomendada." } },
    ],
  },
};

export const Route = createFileRoute("/serveis/plaques-solars")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja de plaques solars i fotovoltaiques | Netgar" },
      { name: "description", content: "Neteja professional de plaques solars amb aigua osmotitzada, sense abrasius i amb treball segur en altura a Girona." },
      { property: "og:title", content: "Neteja de plaques solars | Netgar" },
      { property: "og:description", content: "Recupera rendiment fotovoltaic amb neteja tècnica, informe fotogràfic i pla anual." },
      { property: "og:url", content: "https://netgar.com/serveis/plaques-solars" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/plaques-solars" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
