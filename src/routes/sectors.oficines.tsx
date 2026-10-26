import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/home-office-clean.jpg";
import bandAsset from "@/assets/netgar-oficines-sala-reunions.jpg.asset.json";

const DATA: SpecializedPageData = {
  kicker: { ca: "Sectors · Oficines", es: "Sectores · Oficinas" },
  title: { ca: "Oficines impecables abans que arribi el primer equip.", es: "Oficinas impecables antes de que llegue el primer equipo." },
  intro: { ca: "Neteja discreta i constant per a oficines, despatxos i espais corporatius: horaris flexibles, personal fix i un estàndard visible cada dia.", es: "Limpieza discreta y constante para oficinas, despachos y espacios corporativos: horarios flexibles, personal fijo y un estándar visible cada día." },
  image,
  imageAlt: { ca: "Oficina neta i lluminosa mantinguda per Netgar", es: "Oficina limpia y luminosa mantenida por Netgar" },
  bandImage: {
    src: bandAsset.url,
    alt: { ca: "Sala de reunions neta i enllestida per l'equip de Netgar abans de l'inici de la jornada", es: "Sala de reuniones limpia y preparada por el equipo de Netgar antes del inicio de la jornada" },
  },
  highlights: [
    { value: { ca: "Personal fix", es: "Personal fijo" }, label: { ca: "La mateixa persona de referència, amb suplències cobertes.", es: "La misma persona de referencia, con suplencias cubiertas." } },
    { value: { ca: "Horari flexible", es: "Horario flexible" }, label: { ca: "Abans d'obrir, en horari de migdia o després del tancament.", es: "Antes de abrir, a mediodía o después del cierre." } },
    { value: { ca: "Eco", es: "Eco" }, label: { ca: "Productes de baix impacte i microfibra per zones.", es: "Productos de bajo impacto y microfibra por zonas." } },
    { value: { ca: "Consumibles", es: "Consumibles" }, label: { ca: "Gestió i reposició de paper, sabó i higiene femenina.", es: "Gestión y reposición de papel, jabón e higiene femenina." } },
  ],
  includes: [
    { title: { ca: "Llocs de treball i sales", es: "Puestos de trabajo y salas" }, text: { ca: "Taules, pantalles, telèfons i sales de reunions amb desinfecció de punts de contacte.", es: "Mesas, pantallas, teléfonos y salas de reuniones con desinfección de puntos de contacto." } },
    { title: { ca: "Recepció i zones comunes", es: "Recepción y zonas comunes" }, text: { ca: "Primera impressió cuidada: vidres interiors, terres, ascensors i mobiliari.", es: "Primera impresión cuidada: cristales interiores, suelos, ascensores y mobiliario." } },
    { title: { ca: "Lavabos i office", es: "Aseos y office" }, text: { ca: "Desinfecció diària, control d'olors, rentaplats i reposició de consumibles.", es: "Desinfección diaria, control de olores, lavavajillas y reposición de consumibles." } },
    { title: { ca: "Neteges periòdiques", es: "Limpiezas periódicas" }, text: { ca: "Moquetes, tapisseries, vidres i abrillantats programats fora d'hores punta.", es: "Moquetas, tapicerías, cristales y abrillantados programados fuera de horas punta." } },
    { title: { ca: "Espais flexibles", es: "Espacios flexibles" }, text: { ca: "Coworkings i oficines amb rotació alta: reposició i repassos durant la jornada.", es: "Coworkings y oficinas con alta rotación: reposición y repasos durante la jornada." } },
    { title: { ca: "Confidencialitat", es: "Confidencialidad" }, text: { ca: "Equip format en protecció de dades, accés controlat i tracte de documentació sensible.", es: "Equipo formado en protección de datos, acceso controlado y trato de documentación sensible." } },
  ],
  process: [
    { title: { ca: "Anàlisi de l'espai", es: "Análisis del espacio" }, text: { ca: "Comptem metres, persones i usos reals per dimensionar hores i freqüències sense excessos.", es: "Contamos metros, personas y usos reales para dimensionar horas y frecuencias sin excesos." } },
    { title: { ca: "Pla de neteja", es: "Plan de limpieza" }, text: { ca: "Assignem tasques diàries, setmanals i mensuals amb un calendari que pots consultar.", es: "Asignamos tareas diarias, semanales y mensuales con un calendario que puedes consultar." } },
    { title: { ca: "Posada en marxa", es: "Puesta en marcha" }, text: { ca: "Presentem l'equip, acordem accessos i claus, i fem una neteja inicial de posada a punt.", es: "Presentamos el equipo, acordamos accesos y llaves, y hacemos una limpieza inicial de puesta a punto." } },
    { title: { ca: "Seguiment", es: "Seguimiento" }, text: { ca: "Visites de supervisió i un canal directe per resoldre qualsevol detall el mateix dia.", es: "Visitas de supervisión y un canal directo para resolver cualquier detalle el mismo día." } },
  ],
  note: { ca: "Un entorn net millora la salut, la concentració i la imatge que projectes davant els teus clients.", es: "Un entorno limpio mejora la salud, la concentración y la imagen que proyectas ante tus clientes." },
};

export const Route = createFileRoute("/sectors/oficines")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'oficines i espais corporatius | Netgar" },
      { name: "description", content: "Neteja professional d'oficines a Olot i Girona: personal fix, horaris flexibles, consumibles i neteges periòdiques." },
      { property: "og:title", content: "Neteja d'oficines i espais corporatius | Netgar" },
      { property: "og:description", content: "Personal fix, horaris flexibles i un estàndard de neteja visible cada dia." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/sectors/oficines" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/sectors/oficines" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
