import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Garatges i aparcaments", es: "Servicio complementario · Garajes y aparcamientos" },
  title: { ca: "Garatges i soterranis nets, sense tancar l'accés.", es: "Garajes y sótanos limpios, sin cerrar el acceso." },
  intro: {
    ca: "Netegem aparcaments soterranis, garatges comunitaris, rampes i trasters amb fregadores i hidropressió. Treballem per zones i a l'horari que menys molesti, perquè els vehicles puguin continuar entrant i sortint.",
    es: "Limpiamos aparcamientos subterráneos, garajes comunitarios, rampas y trasteros con fregadoras e hidropresión. Trabajamos por zonas y en el horario que menos moleste, para que los vehículos puedan seguir entrando y saliendo.",
  },
  hero: { src: "/media/real/netgar-garatge-soterrani.jpg", width: 1448, height: 1086, alt: { ca: "Aparcament soterrani net, amb paviment de formigó, parets blanques i portes de garatge metàl·liques", es: "Aparcamiento subterráneo limpio, con pavimento de hormigón, paredes blancas y puertas de garaje metálicas" } },
  heroVariant: "integrated",
  highlights: [
    { value: { ca: "Maquinària", es: "Maquinaria" }, label: { ca: "Fregadores i hidropressió per a grans superfícies de formigó.", es: "Fregadoras e hidropresión para grandes superficies de hormigón." } },
    { value: { ca: "Per zones", es: "Por zonas" }, label: { ca: "Avancem per sectors senyalitzats sense bloquejar l'aparcament.", es: "Avanzamos por sectores señalizados sin bloquear el aparcamiento." } },
    { value: { ca: "Taques d'oli", es: "Manchas de aceite" }, label: { ca: "Tractament específic d'olis, greixos i marques de pneumàtics.", es: "Tratamiento específico de aceites, grasas y marcas de neumáticos." } },
    { value: { ca: "Al teu horari", es: "A tu horario" }, label: { ca: "Puntual o periòdic, a primera hora, de nit o en cap de setmana.", es: "Puntual o periódico, a primera hora, de noche o en fin de semana." } },
  ],
  featureA: {
    kicker: { ca: "Com ho fem", es: "Cómo lo hacemos" },
    title: { ca: "Del sostre al desguàs, en l'ordre correcte.", es: "Del techo al desagüe, en el orden correcto." },
    text: { ca: "Primer traiem la pols de parets i instal·lacions, després escombrem i fregem, i acabem amb rampes i reixes perquè l'aigua surti neta.", es: "Primero quitamos el polvo de paredes e instalaciones, después barremos y fregamos, y terminamos con rampas y rejillas para que el agua salga limpia." },
    photo: { src: "/media/real/netgar-garatge-rampa.jpg", width: 1448, height: 1086, alt: { ca: "Rampa d'accés d'un garatge soterrani neta, amb la porta de reixa al fons", es: "Rampa de acceso de un garaje subterráneo limpia, con la puerta de reja al fondo" } },
    items: [
      { title: { ca: "Escombrat mecànic i fregat", es: "Barrido mecánico y fregado" }, text: { ca: "Places, carrils i zones de pas amb fregadora i aspiració.", es: "Plazas, carriles y zonas de paso con fregadora y aspiración." } },
      { title: { ca: "Hidropressió de rampes", es: "Hidropresión de rampas" }, text: { ca: "Entrades i sortides, on s'acumulen més fang i goma de pneumàtic.", es: "Entradas y salidas, donde se acumulan más barro y goma de neumático." } },
      { title: { ca: "Taques d'oli i greix", es: "Manchas de aceite y grasa" }, text: { ca: "Desgreixants adequats al formigó per recuperar l'aspecte del paviment.", es: "Desengrasantes adecuados al hormigón para recuperar el aspecto del pavimento." } },
    ],
  },
  featureB: {
    kicker: { ca: "Sense molèsties", es: "Sin molestias" },
    title: { ca: "Els veïns i usuaris continuen fent servir l'aparcament.", es: "Los vecinos y usuarios siguen usando el aparcamiento." },
    text: { ca: "Avisem amb antelació, senyalitzem la zona on treballem i deixem sempre un pas lliure, perquè ningú es quedi amb el cotxe tancat.", es: "Avisamos con antelación, señalizamos la zona donde trabajamos y dejamos siempre un paso libre, para que nadie se quede con el coche encerrado." },
    photo: { src: "/media/real/netgar-garatge-porta.jpg", width: 1448, height: 1086, alt: { ca: "Garatge soterrani net amb portes metàl·liques de traster i una moto aparcada al fons", es: "Garaje subterráneo limpio con puertas metálicas de trastero y una moto aparcada al fondo" } },
    items: [
      { title: { ca: "Avís previ", es: "Aviso previo" }, text: { ca: "Cartells i comunicació a la comunitat o a l'administrador amb la data i les zones.", es: "Carteles y comunicación a la comunidad o al administrador con la fecha y las zonas." } },
      { title: { ca: "Zones abalisades", es: "Zonas balizadas" }, text: { ca: "Paviment mullat senyalitzat i passos alternatius mentre s'asseca.", es: "Pavimento mojado señalizado y pasos alternativos mientras se seca." } },
      { title: { ca: "Aigües controlades", es: "Aguas controladas" }, text: { ca: "L'aigua bruta va als desguassos previstos, sense embassaments.", es: "El agua sucia va a los desagües previstos, sin encharcamientos." } },
    ],
  },
  cards: [
    { title: { ca: "Per a comunitats i administradors", es: "Para comunidades y administradores" }, text: { ca: "Pressupost clar per planta o per neteja, i un interlocutor únic per a l'administrador de finques.", es: "Presupuesto claro por planta o por limpieza, y un interlocutor único para el administrador de fincas." } },
    { title: { ca: "Puntual o periòdic", es: "Puntual o periódico" }, text: { ca: "Una neteja a fons anual o un manteniment trimestral perquè el garatge no torni a enfosquir-se.", es: "Una limpieza a fondo anual o un mantenimiento trimestral para que el garaje no vuelva a oscurecerse." } },
  ],
  scope: {
    kicker: { ca: "Què inclou", es: "Qué incluye" },
    title: { ca: "Tot l'aparcament, no només el terra.", es: "Todo el aparcamiento, no solo el suelo." },
    items: [
      { title: { ca: "Paviments de formigó", es: "Pavimentos de hormigón" }, text: { ca: "Places, carrils i zones de maniobra.", es: "Plazas, carriles y zonas de maniobra." } },
      { title: { ca: "Rampes i accessos", es: "Rampas y accesos" }, text: { ca: "Entrades, sortides i portes de vehicles.", es: "Entradas, salidas y puertas de vehículos." } },
      { title: { ca: "Parets i pilars", es: "Paredes y pilares" }, text: { ca: "Pols, teranyines i marques a l'alçada dels vehicles.", es: "Polvo, telarañas y marcas a la altura de los vehículos." } },
      { title: { ca: "Sostres i instal·lacions", es: "Techos e instalaciones" }, text: { ca: "Canonades, lluminàries, extintors i senyalització.", es: "Tuberías, luminarias, extintores y señalización." } },
      { title: { ca: "Reixes i embornals", es: "Rejillas e imbornales" }, text: { ca: "Desguassos nets perquè l'aigua circuli i no faci olor.", es: "Desagües limpios para que el agua circule y no huela." } },
      { title: { ca: "Trasters i zones comunes", es: "Trasteros y zonas comunes" }, text: { ca: "Passadissos de trasters, vestíbuls, escales i ascensors.", es: "Pasillos de trasteros, vestíbulos, escaleras y ascensores." } },
    ],
  },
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
  component: () => <ServicePage data={DATA} />,
});
