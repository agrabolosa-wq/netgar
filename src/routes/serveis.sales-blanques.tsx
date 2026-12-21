import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
const image = "/media/real/netgar-sala-blanca-vidres.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Sales blanques", es: "Servicios técnicos · Salas blancas" },
  title: { ca: "Sales blanques amb protocol, evidència i validació.", es: "Salas blancas con protocolo, evidencia y validación." },
  intro: { ca: "Neteja d'entorns controlats per a indústria farmacèutica, veterinària, cosmètica i laboratoris, amb personal format en gowning i procediments escrits.", es: "Limpieza de entornos controlados para industria farmacéutica, veterinaria, cosmética y laboratorios, con personal formado en gowning y procedimientos escritos." },
  image,
  imageAlt: { ca: "Operari amb granota, còfia i calces netejant els vidres d'un passadís de sala blanca", es: "Operario con mono, cofia y calzas limpiando los cristales de un pasillo de sala blanca" },
  bandImage: { src: "/media/real/netgar-sala-blanca-alcada.jpg", alt: { ca: "Operari amb bata, còfia i guants netejant amb pal telescòpic les parets altes d'una sala blanca", es: "Operario con bata, cofia y guantes limpiando con pértiga telescópica las paredes altas de una sala blanca" } },
  highlights: [
    { value: { ca: "GMP", es: "GMP" }, label: { ca: "Procediments compatibles amb normes de correcta fabricació.", es: "Procedimientos compatibles con normas de correcta fabricación." } },
    { value: { ca: "Gowning", es: "Gowning" }, label: { ca: "Personal format en entrada, vestimenta i circulació en zones netes.", es: "Personal formado en entrada, vestimenta y circulación en zonas limpias." } },
    { value: { ca: "Traçabilitat", es: "Trazabilidad" }, label: { ca: "Registre de lots de producte, dilucions i signatures per sala.", es: "Registro de lotes de producto, diluciones y firmas por sala." } },
    { value: { ca: "Zonificació", es: "Zonificación" }, label: { ca: "Material dedicat i codi de colors per grau de neteja.", es: "Material dedicado y código de colores por grado de limpieza." } },
  ],
  includes: [
    { title: { ca: "Neteja i desinfecció per graus", es: "Limpieza y desinfección por grados" }, text: { ca: "Rutines diferenciades segons la classificació de cada sala i el risc del producte.", es: "Rutinas diferenciadas según la clasificación de cada sala y el riesgo del producto." } },
    { title: { ca: "Rotació de desinfectants", es: "Rotación de desinfectantes" }, text: { ca: "Pla de rotació per evitar resistències, amb fitxes tècniques i de seguretat.", es: "Plan de rotación para evitar resistencias, con fichas técnicas y de seguridad." } },
    { title: { ca: "Material dedicat", es: "Material dedicado" }, text: { ca: "Mopes i microfibra d'un sol ús o esterilitzables, exclusius de cada zona.", es: "Mopas y microfibra de un solo uso o esterilizables, exclusivos de cada zona." } },
    { title: { ca: "Superfícies crítiques", es: "Superficies críticas" }, text: { ca: "Cabines, taules de treball, envasadores i parets amb tècnica de passades controlades.", es: "Cabinas, mesas de trabajo, envasadoras y paredes con técnica de pasadas controladas." } },
    { title: { ca: "Suport a validacions", es: "Apoyo a validaciones" }, text: { ca: "Acompanyem mostreigs microbiològics i accions correctives quan un resultat surt fora de límit.", es: "Acompañamos muestreos microbiológicos y acciones correctivas cuando un resultado sale fuera de límite." } },
    { title: { ca: "Documentació", es: "Documentación" }, text: { ca: "POEs, registres signats i informes preparats per a auditories de client o autoritat.", es: "PNTs, registros firmados e informes preparados para auditorías de cliente o autoridad." } },
  ],
  process: [
    { title: { ca: "Avaluació de l'entorn", es: "Evaluación del entorno" }, text: { ca: "Revisem classificació de sales, fluxos de material i personal, i requisits del teu sistema de qualitat.", es: "Revisamos clasificación de salas, flujos de material y personal, y requisitos de tu sistema de calidad." } },
    { title: { ca: "Redacció de procediments", es: "Redacción de procedimientos" }, text: { ca: "Escrivim els POEs de neteja amb freqüències, productes, contactes i responsables.", es: "Redactamos los PNTs de limpieza con frecuencias, productos, tiempos de contacto y responsables." } },
    { title: { ca: "Formació i qualificació", es: "Formación y cualificación" }, text: { ca: "Formem l'equip assignat i verifiquem la seva tècnica abans d'entrar en zona controlada.", es: "Formamos al equipo asignado y verificamos su técnica antes de entrar en zona controlada." } },
    { title: { ca: "Verificació contínua", es: "Verificación continua" }, text: { ca: "Controls interns, revisió de registres i millora del protocol segons resultats analítics.", es: "Controles internos, revisión de registros y mejora del protocolo según resultados analíticos." } },
  ],
  note: { ca: "En un entorn controlat, cada gest té un procediment i cada procediment deixa evidència.", es: "En un entorno controlado, cada gesto tiene un procedimiento y cada procedimiento deja evidencia." },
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
  component: () => <SpecializedPage data={DATA} />,
});
