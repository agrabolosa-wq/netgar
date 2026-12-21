import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Garatges i aparcaments", es: "Servicios técnicos · Garajes y aparcamientos" },
  title: { ca: "Garatges i soterranis nets, sense tancar l'accés.", es: "Garajes y sótanos limpios, sin cerrar el acceso." },
  intro: {
    ca: "Neteja d'aparcaments soterranis, garatges comunitaris, rampes i trasters amb fregadores i hidropressió. Treballem per zones i en l'horari que menys molesti, perquè els vehicles puguin continuar entrant i sortint.",
    es: "Limpieza de aparcamientos subterráneos, garajes comunitarios, rampas y trasteros con fregadoras e hidropresión. Trabajamos por zonas y en el horario que menos moleste, para que los vehículos puedan seguir entrando y saliendo.",
  },
  image: "/media/real/netgar-garatge-soterrani.jpg",
  imageAlt: { ca: "Aparcament soterrani net, amb paviment de formigó, parets blanques i portes de garatge metàl·liques", es: "Aparcamiento subterráneo limpio, con pavimento de hormigón, paredes blancas y puertas de garaje metálicas" },
  bandImage: { src: "/media/real/netgar-garatge-rampa.jpg", alt: { ca: "Rampa d'accés d'un garatge soterrani neta, amb la porta de reixa al fons", es: "Rampa de acceso de un garaje subterráneo limpia, con la puerta de reja al fondo" } },
  highlights: [
    { value: { ca: "Maquinària", es: "Maquinaria" }, label: { ca: "Fregadores i hidropressió per a grans superfícies de formigó.", es: "Fregadoras e hidropresión para grandes superficies de hormigón." } },
    { value: { ca: "Per zones", es: "Por zonas" }, label: { ca: "Senyalitzem i avancem per sectors sense bloquejar l'aparcament.", es: "Señalizamos y avanzamos por sectores sin bloquear el aparcamiento." } },
    { value: { ca: "Taques d'oli", es: "Manchas de aceite" }, label: { ca: "Tractament específic d'olis, greixos i marques de pneumàtics.", es: "Tratamiento específico de aceites, grasas y marcas de neumáticos." } },
    { value: { ca: "Al teu horari", es: "A tu horario" }, label: { ca: "Servei puntual o periòdic, a primera hora, de nit o en cap de setmana.", es: "Servicio puntual o periódico, a primera hora, de noche o en fin de semana." } },
  ],
  includes: [
    { title: { ca: "Paviments de formigó", es: "Pavimentos de hormigón" }, text: { ca: "Escombrat mecànic i fregat amb aspiració de places, carrils i zones de pas.", es: "Barrido mecánico y fregado con aspiración de plazas, carriles y zonas de paso." } },
    { title: { ca: "Rampes i accessos", es: "Rampas y accesos" }, text: { ca: "Hidropressió de rampes, entrades i sortides, on s'acumula més brutícia.", es: "Hidropresión de rampas, entradas y salidas, donde se acumula más suciedad." } },
    { title: { ca: "Taques d'oli i greix", es: "Manchas de aceite y grasa" }, text: { ca: "Desgreixants adequats al formigó per recuperar l'aspecte del paviment.", es: "Desengrasantes adecuados al hormigón para recuperar el aspecto del pavimento." } },
    { title: { ca: "Parets, sostres i instal·lacions", es: "Paredes, techos e instalaciones" }, text: { ca: "Pols i teranyines de parets, pilars, canonades, lluminàries i senyalització.", es: "Polvo y telarañas de paredes, pilares, tuberías, luminarias y señalización." } },
    { title: { ca: "Reixes i embornals", es: "Rejillas e imbornales" }, text: { ca: "Neteja de reixes de desguàs perquè l'aigua circuli i no hi hagi males olors.", es: "Limpieza de rejillas de desagüe para que el agua circule y no haya malos olores." } },
    { title: { ca: "Trasters i zones comunes", es: "Trasteros y zonas comunes" }, text: { ca: "Passadissos de trasters, vestíbuls, escales i ascensors de l'aparcament.", es: "Pasillos de trasteros, vestíbulos, escaleras y ascensores del aparcamiento." } },
  ],
  process: [],
  note: { ca: "Per a comunitats de propietaris, administradors de finques, empreses i aparcaments públics.", es: "Para comunidades de propietarios, administradores de fincas, empresas y aparcamientos públicos." },
};

export const Route = createFileRoute("/serveis/garatges")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja de garatges i aparcaments soterranis a Girona | Netgar" },
      { name: "description", content: "Neteja de garatges comunitaris, aparcaments soterranis, rampes i trasters amb fregadores i hidropressió. Treballem per zones i al teu horari, a Olot, Girona i comarques." },
      { property: "og:title", content: "Neteja de garatges i aparcaments soterranis | Netgar" },
      { property: "og:description", content: "Fregadores, hidropressió i tractament de taques d'oli, per zones i sense tancar l'accés." },
      { property: "og:url", content: "https://netgar.com/serveis/garatges" }, { property: "og:type", content: "website" },
      { property: "og:image", content: "https://netgar.com/media/real/netgar-garatge-soterrani.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/garatges" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
