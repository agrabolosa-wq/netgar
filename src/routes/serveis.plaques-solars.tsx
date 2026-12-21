import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
const image = "/media/real/netgar-plaques-terrat.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Plaques solars", es: "Servicios técnicos · Placas solares" },
  title: { ca: "Plaques netes, més producció i menys desgast.", es: "Placas limpias, más producción y menos desgaste." },
  intro: { ca: "Neteja especialitzada de instal·lacions fotovoltaiques en cobertes industrials, naus i equipaments, amb aigua osmotitzada i treball segur en altura.", es: "Limpieza especializada de instalaciones fotovoltaicas en cubiertas industriales, naves y equipamientos, con agua osmotizada y trabajo seguro en altura." },
  image,
  imageAlt: { ca: "Dos operaris amb casc i arnès netejant amb pèrtiga i aigua la coberta d'un edifici", es: "Dos operarios con casco y arnés limpiando con pértiga y agua la cubierta de un edificio" },
  highlights: [
    { value: { ca: "+ rendiment", es: "+ rendimiento" }, label: { ca: "La brutícia acumulada pot reduir la producció de manera notable.", es: "La suciedad acumulada puede reducir la producción de forma notable." } },
    { value: { ca: "Aigua osmotitzada", es: "Agua osmotizada" }, label: { ca: "Sense calç ni residus: no deixa marques sobre el vidre.", es: "Sin cal ni residuos: no deja marcas sobre el cristal." } },
    { value: { ca: "Sense abrasius", es: "Sin abrasivos" }, label: { ca: "Capçals i raspalls que respecten la capa antireflex.", es: "Cabezales y cepillos que respetan la capa antirreflejo." } },
    { value: { ca: "Treball segur", es: "Trabajo seguro" }, label: { ca: "Personal format en altura amb línies de vida i EPIs certificats.", es: "Personal formado en altura con líneas de vida y EPIs certificados." } },
  ],
  includes: [
    { title: { ca: "Neteja de mòduls", es: "Limpieza de módulos" }, text: { ca: "Eliminació de pols, pol·len, sals, excrements d'ocell i dipòsits industrials.", es: "Eliminación de polvo, polen, sales, excrementos de ave y depósitos industriales." } },
    { title: { ca: "Perxes telescòpiques", es: "Pértigas telescópicas" }, text: { ca: "Accés a fileres altes sense trepitjar el mòdul ni forçar l'estructura.", es: "Acceso a filas altas sin pisar el módulo ni forzar la estructura." } },
    { title: { ca: "Revisió visual", es: "Revisión visual" }, text: { ca: "Informem de vidres trencats, connectors solts o vegetació que fa ombra.", es: "Informamos de cristales rotos, conectores sueltos o vegetación que hace sombra." } },
    { title: { ca: "Cobertes i canals", es: "Cubiertas y canales" }, text: { ca: "Neteja de canals i desguassos de la coberta per evitar embassaments.", es: "Limpieza de canales y desagües de la cubierta para evitar encharcamientos." } },
    { title: { ca: "Plans anuals", es: "Planes anuales" }, text: { ca: "Una o dues intervencions l'any segons entorn, inclinació i tipus de brutícia.", es: "Una o dos intervenciones al año según entorno, inclinación y tipo de suciedad." } },
    { title: { ca: "Informe fotogràfic", es: "Informe fotográfico" }, text: { ca: "Abans i després de cada camp, amb data i zona per justificar el manteniment.", es: "Antes y después de cada campo, con fecha y zona para justificar el mantenimiento." } },
  ],
  process: [
    { title: { ca: "Estudi de la instal·lació", es: "Estudio de la instalación" }, text: { ca: "Revisem accessos, inclinació, tipus de coberta i punts d'ancoratge disponibles.", es: "Revisamos accesos, inclinación, tipo de cubierta y puntos de anclaje disponibles." } },
    { title: { ca: "Pla de seguretat", es: "Plan de seguridad" }, text: { ca: "Preparem el pla de treball en altura, permisos i coordinació d'activitats empresarials.", es: "Preparamos el plan de trabajo en altura, permisos y coordinación de actividades empresariales." } },
    { title: { ca: "Neteja controlada", es: "Limpieza controlada" }, text: { ca: "Treballem en hores de baixa radiació per protegir els mòduls i el rendiment.", es: "Trabajamos en horas de baja radiación para proteger los módulos y el rendimiento." } },
    { title: { ca: "Informe i calendari", es: "Informe y calendario" }, text: { ca: "Entreguem informe del servei i proposem la següent intervenció recomanada.", es: "Entregamos informe del servicio y proponemos la siguiente intervención recomendada." } },
  ],
  note: { ca: "Una placa neta produeix més: el manteniment es paga amb l'energia que recuperes.", es: "Una placa limpia produce más: el mantenimiento se paga con la energía que recuperas." },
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
  component: () => <SpecializedPage data={DATA} />,
});
