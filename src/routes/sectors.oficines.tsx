import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";
const image = "https://images.pexels.com/photos/7141029/pexels-photo-7141029.jpeg?auto=compress&cs=tinysrgb&w=1600";

const DATA: ServicePageData = {
  kicker: { ca: "Sectors · Oficines", es: "Sectores · Oficinas" },
  title: { ca: "Oficines impecables abans que arribi el primer equip.", es: "Oficinas impecables antes de que llegue el primer equipo." },
  intro: {
    ca: "Neteja discreta i constant per a oficines, despatxos i espais corporatius: personal fix, horaris que no molesten i un estàndard que es nota cada matí.",
    es: "Limpieza discreta y constante para oficinas, despachos y espacios corporativos: personal fijo, horarios que no molestan y un estándar que se nota cada mañana.",
  },
  hero: { src: image, width: 1600, height: 1067, alt: { ca: "Oficina neta i lluminosa mantinguda per Netgar", es: "Oficina limpia y luminosa mantenida por Netgar" } },
  highlights: [
    { value: { ca: "Personal fix", es: "Personal fijo" }, label: { ca: "La mateixa persona de referència, amb les suplències cobertes.", es: "La misma persona de referencia, con las suplencias cubiertas." } },
    { value: { ca: "Horari flexible", es: "Horario flexible" }, label: { ca: "Abans d'obrir, al migdia o després de tancar.", es: "Antes de abrir, al mediodía o después de cerrar." } },
    { value: { ca: "Productes eco", es: "Productos eco" }, label: { ca: "Baix impacte i microfibra per zones.", es: "Bajo impacto y microfibra por zonas." } },
    { value: { ca: "Consumibles", es: "Consumibles" }, label: { ca: "Gestió i reposició de paper, sabó i higiene femenina.", es: "Gestión y reposición de papel, jabón e higiene femenina." } },
  ],
  featureA: {
    kicker: { ca: "Dia a dia", es: "Día a día" },
    title: { ca: "Que la primera impressió sigui sempre bona.", es: "Que la primera impresión sea siempre buena." },
    text: { ca: "Ens centrem en el que veuen les visites i en el que toca l'equip cada dia: recepció, llocs de treball, sales i lavabos.", es: "Nos centramos en lo que ven las visitas y en lo que toca el equipo cada día: recepción, puestos de trabajo, salas y aseos." },
    photo: { src: "https://images.pexels.com/photos/2505120/pexels-photo-2505120.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1600, height: 1067, alt: { ca: "Planta d'oficines diàfana, neta i lluminosa", es: "Planta de oficinas diáfana, limpia y luminosa" } },
    items: [
      { title: { ca: "Llocs de treball i sales", es: "Puestos de trabajo y salas" }, text: { ca: "Taules, pantalles, telèfons i punts de contacte desinfectats.", es: "Mesas, pantallas, teléfonos y puntos de contacto desinfectados." } },
      { title: { ca: "Recepció i zones comunes", es: "Recepción y zonas comunes" }, text: { ca: "Vidres interiors, terres, ascensors i mobiliari.", es: "Cristales interiores, suelos, ascensores y mobiliario." } },
      { title: { ca: "Vidres i façana", es: "Cristales y fachada" }, text: { ca: "Vidres exteriors i murs cortina, també en altura.", es: "Cristales exteriores y muros cortina, también en altura." } },
    ],
  },
  featureB: {
    kicker: { ca: "Confiança", es: "Confianza" },
    title: { ca: "Gent de confiança a la teva oficina.", es: "Gente de confianza en tu oficina." },
    text: { ca: "Treballem amb accés controlat i amb un equip format en confidencialitat, perquè puguis deixar-nos les claus amb tranquil·litat.", es: "Trabajamos con acceso controlado y con un equipo formado en confidencialidad, para que puedas dejarnos las llaves con tranquilidad." },
    photo: { src: "https://images.pexels.com/photos/22718136/pexels-photo-22718136.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1600, height: 1067, alt: { ca: "Sala de reunions endreçada i neta", es: "Sala de reuniones ordenada y limpia" } },
    items: [
      { title: { ca: "Confidencialitat", es: "Confidencialidad" }, text: { ca: "Equip format en protecció de dades i tracte de documentació sensible.", es: "Equipo formado en protección de datos y trato de documentación sensible." } },
      { title: { ca: "Interlocutor únic", es: "Interlocutor único" }, text: { ca: "Un responsable assignat i un canal directe per resoldre qualsevol detall.", es: "Un responsable asignado y un canal directo para resolver cualquier detalle." } },
      { title: { ca: "Supervisió", es: "Supervisión" }, text: { ca: "Visites de control periòdiques i revisió del pla quan canvia l'ús de l'espai.", es: "Visitas de control periódicas y revisión del plan cuando cambia el uso del espacio." } },
    ],
  },
  cards: [
    { title: { ca: "Neteges periòdiques", es: "Limpiezas periódicas" }, text: { ca: "Moquetes, tapisseries, vidres i abrillantats programats fora d'hores punta, perquè el manteniment diari no es quedi curt.", es: "Moquetas, tapicerías, cristales y abrillantados programados fuera de horas punta, para que el mantenimiento diario no se quede corto." } },
    { title: { ca: "Espais flexibles", es: "Espacios flexibles" }, text: { ca: "Coworkings i oficines amb molta rotació: repassos i reposició durant la jornada, quan més es necessita.", es: "Coworkings y oficinas con mucha rotación: repasos y reposición durante la jornada, cuando más se necesita." } },
  ],
  scope: {
    kicker: { ca: "Què inclou", es: "Qué incluye" },
    title: { ca: "Tot el que fa que una oficina funcioni.", es: "Todo lo que hace que una oficina funcione." },
    items: [
      { title: { ca: "Llocs de treball", es: "Puestos de trabajo" }, text: { ca: "Taules, cadires, pantalles i perifèrics.", es: "Mesas, sillas, pantallas y periféricos." } },
      { title: { ca: "Sales de reunions", es: "Salas de reuniones" }, text: { ca: "A punt abans de cada reunió important.", es: "A punto antes de cada reunión importante." } },
      { title: { ca: "Lavabos i office", es: "Aseos y office" }, text: { ca: "Desinfecció diària, control d'olors i rentaplats.", es: "Desinfección diaria, control de olores y lavavajillas." } },
      { title: { ca: "Recepció i accessos", es: "Recepción y accesos" }, text: { ca: "Vidres, terres i mobiliari d'entrada.", es: "Cristales, suelos y mobiliario de entrada." } },
      { title: { ca: "Vidres i façanes", es: "Cristales y fachadas" }, text: { ca: "Interiors, exteriors i en altura.", es: "Interiores, exteriores y en altura." } },
      { title: { ca: "Consumibles", es: "Consumibles" }, text: { ca: "Control d'estoc i reposició.", es: "Control de stock y reposición." } },
    ],
  },
};

export const Route = createFileRoute("/sectors/oficines")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'oficines i espais corporatius | Netgar" },
      { name: "description", content: "Neteja professional d'oficines a Olot i Girona: personal fix, horaris flexibles, consumibles i neteges periòdiques." },
      { property: "og:title", content: "Neteja d'oficines i espais corporatius | Netgar" },
      { property: "og:description", content: "Personal fix, horaris flexibles i un estàndard de neteja visible cada dia." },
      { property: "og:url", content: "https://netgar.com/sectors/oficines" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/sectors/oficines" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
