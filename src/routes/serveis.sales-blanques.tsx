import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Sales blanques", es: "Servicio complementario · Salas blancas" },
  title: { ca: "Sales blanques amb protocol, evidència i validació.", es: "Salas blancas con protocolo, evidencia y validación." },
  intro: {
    ca: "Netegem entorns controlats d'indústria farmacèutica, veterinària, cosmètica i laboratoris seguint els teus procediments: personal format en vestimenta i circulació, material dedicat per zona i registres preparats per a qualsevol auditoria.",
    es: "Limpiamos entornos controlados de industria farmacéutica, veterinaria, cosmética y laboratorios siguiendo tus procedimientos: personal formado en vestimenta y circulación, material dedicado por zona y registros preparados para cualquier auditoría.",
  },
  hero: { src: "/media/real/netgar-sala-blanca-vidres.jpg", width: 1088, height: 1446, position: "40% 45%", alt: { ca: "Operari amb granota, còfia i calces netejant els vidres d'un passadís de sala blanca", es: "Operario con mono, cofia y calzas limpiando los cristales de un pasillo de sala blanca" } },
  heroVariant: "integrated",
  highlights: [
    { value: { ca: "GMP", es: "GMP" }, label: { ca: "Procediments compatibles amb les normes de correcta fabricació.", es: "Procedimientos compatibles con las normas de correcta fabricación." } },
    { value: { ca: "Vestimenta", es: "Vestimenta" }, label: { ca: "Entrada, canvi i circulació en zones netes segons el teu protocol.", es: "Entrada, cambio y circulación en zonas limpias según tu protocolo." } },
    { value: { ca: "Traçabilitat", es: "Trazabilidad" }, label: { ca: "Lots de producte, dilucions i signatures registrats per sala.", es: "Lotes de producto, diluciones y firmas registrados por sala." } },
    { value: { ca: "Zonificació", es: "Zonificación" }, label: { ca: "Material dedicat i codi de colors per grau de neteja.", es: "Material dedicado y código de colores por grado de limpieza." } },
  ],
  featureA: {
    kicker: { ca: "Com netegem", es: "Cómo limpiamos" },
    title: { ca: "De dalt a baix, de net a brut, sense excepcions.", es: "De arriba abajo, de limpio a sucio, sin excepciones." },
    text: { ca: "En una zona classificada l'ordre importa tant com el producte. Seguim seqüències fixes i passades controlades perquè cap superfície torni a contaminar-se.", es: "En una zona clasificada el orden importa tanto como el producto. Seguimos secuencias fijas y pasadas controladas para que ninguna superficie vuelva a contaminarse." },
    photo: { src: "/media/real/netgar-sala-blanca-alcada.jpg", width: 1088, height: 1445, position: "50% 45%", alt: { ca: "Operari amb bata, còfia i guants netejant amb pal telescòpic les parets altes d'una sala blanca", es: "Operario con bata, cofia y guantes limpiando con pértiga telescópica las paredes altas de una sala blanca" } },
    items: [
      { title: { ca: "Neteja i desinfecció per graus", es: "Limpieza y desinfección por grados" }, text: { ca: "Rutines diferents segons la classificació de cada sala i el risc del producte.", es: "Rutinas distintas según la clasificación de cada sala y el riesgo del producto." } },
      { title: { ca: "Rotació de desinfectants", es: "Rotación de desinfectantes" }, text: { ca: "Pla de rotació per evitar resistències, amb fitxes tècniques i de seguretat.", es: "Plan de rotación para evitar resistencias, con fichas técnicas y de seguridad." } },
      { title: { ca: "Material dedicat", es: "Material dedicado" }, text: { ca: "Mopes i microfibra d'un sol ús o esterilitzables, exclusius de cada zona.", es: "Mopas y microfibra de un solo uso o esterilizables, exclusivos de cada zona." } },
    ],
  },
  featureB: {
    kicker: { ca: "Control i documentació", es: "Control y documentación" },
    title: { ca: "Cada gest té un procediment, i cada procediment deixa evidència.", es: "Cada gesto tiene un procedimiento, y cada procedimiento deja evidencia." },
    text: { ca: "Treballem amb el teu sistema de qualitat, no al marge. Els registres que generem estan pensats per presentar-los tal qual en una auditoria de client o d'autoritat.", es: "Trabajamos con tu sistema de calidad, no al margen. Los registros que generamos están pensados para presentarlos tal cual en una auditoría de cliente o de autoridad." },
    photo: { src: "/media/real/netgar-passadis-net.jpg", width: 1088, height: 1446, alt: { ca: "Passadís d'entorn controlat net, amb paviment brillant i parets de panell sanitari", es: "Pasillo de entorno controlado limpio, con pavimento brillante y paredes de panel sanitario" } },
    items: [
      { title: { ca: "Procediments escrits", es: "Procedimientos escritos" }, text: { ca: "Redactem o adaptem els procediments de neteja amb freqüències, productes i responsables.", es: "Redactamos o adaptamos los procedimientos de limpieza con frecuencias, productos y responsables." } },
      { title: { ca: "Registres signats", es: "Registros firmados" }, text: { ca: "Cada intervenció queda registrada per sala, amb data, producte i persona.", es: "Cada intervención queda registrada por sala, con fecha, producto y persona." } },
      { title: { ca: "Suport a validacions", es: "Apoyo a validaciones" }, text: { ca: "Acompanyem els mostrejos microbiològics i les accions correctives quan un resultat surt de límit.", es: "Acompañamos los muestreos microbiológicos y las acciones correctivas cuando un resultado sale de límite." } },
    ],
  },
  cards: [
    { title: { ca: "Personal qualificat abans d'entrar", es: "Personal cualificado antes de entrar" }, text: { ca: "L'equip assignat es forma en el teu protocol i verifiquem la seva tècnica abans de treballar en zona controlada. Sempre les mateixes persones, per no perdre el criteri.", es: "El equipo asignado se forma en tu protocolo y verificamos su técnica antes de trabajar en zona controlada. Siempre las mismas personas, para no perder el criterio." } },
    { title: { ca: "Al ritme de la producció", es: "Al ritmo de la producción" }, text: { ca: "Ens coordinem amb els torns, els canvis de lot i les aturades programades perquè la neteja no s'interposi mai en la fabricació.", es: "Nos coordinamos con los turnos, los cambios de lote y las paradas programadas para que la limpieza nunca se interponga en la fabricación." } },
  ],
  scope: {
    kicker: { ca: "Què inclou", es: "Qué incluye" },
    title: { ca: "Totes les superfícies d'un entorn controlat.", es: "Todas las superficies de un entorno controlado." },
    items: [
      { title: { ca: "Parets, sostres i vidres", es: "Paredes, techos y cristales" }, text: { ca: "Panell sanitari, difusors i vidres de passadís amb pal telescòpic i passades verticals.", es: "Panel sanitario, difusores y cristales de pasillo con pértiga telescópica y pasadas verticales." } },
      { title: { ca: "Paviments", es: "Pavimentos" }, text: { ca: "Paviments continus amb mètode de doble galleda o fregadora dedicada a la zona.", es: "Pavimentos continuos con método de doble cubo o fregadora dedicada a la zona." } },
      { title: { ca: "Superfícies crítiques", es: "Superficies críticas" }, text: { ca: "Cabines, taules de treball, envasadores i punts de contacte.", es: "Cabinas, mesas de trabajo, envasadoras y puntos de contacto." } },
      { title: { ca: "Vestidors i resclosses", es: "Vestuarios y esclusas" }, text: { ca: "Zones de canvi i pas entre graus, amb la freqüència que demana el protocol.", es: "Zonas de cambio y paso entre grados, con la frecuencia que pide el protocolo." } },
      { title: { ca: "Final d'obra i posada en marxa", es: "Final de obra y puesta en marcha" }, text: { ca: "Neteja inicial de sales noves o reformades abans de la qualificació.", es: "Limpieza inicial de salas nuevas o reformadas antes de la cualificación." } },
      { title: { ca: "Documentació", es: "Documentación" }, text: { ca: "Procediments, registres i informes preparats per a auditories.", es: "Procedimientos, registros e informes preparados para auditorías." } },
    ],
  },
};

export const Route = createFileRoute("/serveis/sales-blanques")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja de sales blanques i entorns controlats | Netgar" },
      { name: "description", content: "Neteja GMP de sales blanques per a indústria farmacèutica, veterinària i laboratoris, amb POEs, rotació de desinfectants i registres." },
      { property: "og:title", content: "Neteja de sales blanques | Netgar" },
      { property: "og:description", content: "Personal format en gowning, material dedicat per zones i traçabilitat completa." },
      { property: "og:url", content: "https://netgar.com/serveis/sales-blanques" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/sales-blanques" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
