import type { ArticleData } from "@/components/article-view";
import { REF } from "./references";

export const trentaAnys: ArticleData = {
  kind: "blog",
  kicker: { ca: "Blog · 30 anys de Netgar", es: "Blog · 30 años de Netgar" },
  title: {
    ca: "30 anys de Netgar: d'un petit despatx a Olot a un equip de 120 persones",
    es: "30 años de Netgar: de un pequeño despacho en Olot a un equipo de 120 personas",
  },
  lead: {
    ca: "El 2026 celebrem tres dècades d'ofici. El Diari de Girona hi ha dedicat un reportatge que repassa com un projecte familiar nascut a Olot s'ha convertit en una empresa de neteja professional especialitzada, amb una segona generació al capdavant i nous reptes a l'horitzó. Aquí us ho expliquem en primera persona.",
    es: "En 2026 celebramos tres décadas de oficio. El Diari de Girona le ha dedicado un reportaje que repasa cómo un proyecto familiar nacido en Olot se ha convertido en una empresa de limpieza profesional especializada, con una segunda generación al frente y nuevos retos en el horizonte. Aquí os lo contamos en primera persona.",
  },
  date: "2026-12-18",
  minutes: 7,
  hero: {
    src: "/media/real/netgar-seu-olot.jpg",
    alt: {
      ca: "Façana de la seu de Netgar a Olot, amb el logotip morat i les oficines a la primera planta",
      es: "Fachada de la sede de Netgar en Olot, con el logotipo morado y las oficinas en la primera planta",
    },
  },
  sections: [
    {
      id: "inicis",
      h: { ca: "1996: un projecte familiar que començava a caminar", es: "1996: un proyecto familiar que empezaba a caminar" },
      p: [
        {
          ca: "Netgar va néixer l'any 1996, quan en Pere Linares i la seva dona van decidir emprendre un negoci propi a Olot. Ho van fer en un sector que no coneixien, amb poques eines i moltes ganes de treballar. Els primers anys van ser exigents: cada client es guanyava amb constància i amb la feina ben feta.",
          es: "Netgar nació en el año 1996, cuando Pedro Linares y su mujer decidieron emprender un negocio propio en Olot. Lo hicieron en un sector que no conocían, con pocas herramientas y muchas ganas de trabajar. Los primeros años fueron exigentes: cada cliente se ganaba con constancia y con el trabajo bien hecho.",
        },
        {
          ca: "Des del primer moment, la Iolanda, la filla gran, hi va ser present. Encara estudiava i, des d'un petit despatx, compaginava les classes amb les tasques administratives d'aquella empresa incipient. Era una època sense les eines digitals d'avui, en què gairebé tot es feia a mà, però en què la il·lusió dels seus pares pel projecte va ser el motor per continuar avançant.",
          es: "Desde el primer momento, Iolanda, la hija mayor, estuvo presente. Todavía estudiaba y, desde un pequeño despacho, compaginaba las clases con las tareas administrativas de aquella empresa incipiente. Era una época sin las herramientas digitales de hoy, en la que casi todo se hacía a mano, pero en la que la ilusión de sus padres por el proyecto fue el motor para seguir avanzando.",
        },
      ],
    },
    {
      id: "creixement",
      h: { ca: "Créixer client a client", es: "Crecer cliente a cliente" },
      p: [
        {
          ca: "Amb els anys, Netgar va anar guanyant la confiança de més empreses, va ampliar la plantilla i va incorporar nous serveis. Fa una dècada s'hi va sumar definitivament en Nil, el fill petit, que havia vist créixer el negoci familiar tota la vida i que va orientar la seva formació a aportar-hi una mirada diferent.",
          es: "Con los años, Netgar fue ganando la confianza de más empresas, amplió la plantilla e incorporó nuevos servicios. Hace una década se sumó definitivamente Nil, el hijo pequeño, que había visto crecer el negocio familiar toda la vida y que orientó su formación a aportar una mirada distinta.",
        },
        {
          ca: "Avui som un equip de 120 persones que treballa cada dia en empreses, indústries, laboratoris i institucions de la Garrotxa i de les comarques gironines, i que està ampliant la seva presència a la resta de Catalunya.",
          es: "Hoy somos un equipo de 120 personas que trabaja cada día en empresas, industrias, laboratorios e instituciones de la Garrotxa y de las comarcas gerundenses, y que está ampliando su presencia al resto de Cataluña.",
        },
      ],
    },
    {
      id: "relleu",
      h: { ca: "Un relleu generacional pas a pas", es: "Un relevo generacional paso a paso" },
      p: [
        {
          ca: "El traspàs entre generacions no s'ha fet d'un dia per l'altre. Abans d'assumir la direcció, la Iolanda va passar per les àrees de recursos humans i de gestió operativa, un recorregut que li va permetre conèixer el negoci des de dins. La incorporació d'en Nil va acabar de configurar el tàndem directiu actual.",
          es: "El traspaso entre generaciones no se ha hecho de un día para otro. Antes de asumir la dirección, Iolanda pasó por las áreas de recursos humanos y de gestión operativa, un recorrido que le permitió conocer el negocio desde dentro. La incorporación de Nil acabó de configurar el tándem directivo actual.",
        },
        {
          ca: "En Pere i la seva dona han fet un pas al costat amb la satisfacció de veure que el projecte que van començar té continuïtat. En Pere continua vinculat a l'empresa des del Consell Directiu, aportant-hi l'experiència de trenta anys d'ofici.",
          es: "Pedro y su mujer han dado un paso al lado con la satisfacción de ver que el proyecto que empezaron tiene continuidad. Pedro sigue vinculado a la empresa desde el Consejo Directivo, aportando la experiencia de treinta años de oficio.",
        },
      ],
      figure: {
        src: "/media/real/netgar-direccio-pere-iolanda-nil.jpg",
        alt: {
          ca: "La Iolanda, en Pere i en Nil Linares, dues generacions al capdavant de Netgar",
          es: "Iolanda, Pedro y Nil Linares, dos generaciones al frente de Netgar",
        },
        caption: {
          ca: "La Iolanda, en Pere i en Nil Linares: dues generacions d'una mateixa empresa.",
          es: "Iolanda, Pedro y Nil Linares: dos generaciones de una misma empresa.",
        },
      },
    },
    {
      id: "organitzacio",
      h: { ca: "De fer-ho tot entre tots a una organització professional", es: "De hacerlo todo entre todos a una organización profesional" },
      p: [
        {
          ca: "Un dels grans canvis d'aquests trenta anys ha estat interior. Hem passat d'una empresa en què tothom feia una mica de tot a una organització amb persones especialitzades i equips que assumeixen responsabilitats pròpies. Aquest procés ha demanat aprendre a delegar i, sobretot, a confiar en les persones que formen part de Netgar.",
          es: "Uno de los grandes cambios de estos treinta años ha sido interno. Hemos pasado de una empresa en la que todos hacían un poco de todo a una organización con personas especializadas y equipos que asumen responsabilidades propias. Este proceso ha exigido aprender a delegar y, sobre todo, a confiar en las personas que forman parte de Netgar.",
        },
      ],
      list: [
        { ca: "Operacions i planificació dels serveis.", es: "Operaciones y planificación de los servicios." },
        { ca: "Recursos humans i prevenció de riscos laborals.", es: "Recursos humanos y prevención de riesgos laborales." },
        { ca: "Qualitat i gestió ambiental.", es: "Calidad y gestión ambiental." },
        { ca: "Compres i atenció al client.", es: "Compras y atención al cliente." },
      ],
      figure: {
        src: "/media/real/netgar-recepcio-30-anys.jpg",
        alt: {
          ca: "Recepció de les oficines de Netgar a Olot, amb el taulell morat i dues persones de l'equip",
          es: "Recepción de las oficinas de Netgar en Olot, con el mostrador morado y dos personas del equipo",
        },
        caption: {
          ca: "Les oficines d'Olot, on es coordinen la planificació, la qualitat i l'atenció al client.",
          es: "Las oficinas de Olot, donde se coordinan la planificación, la calidad y la atención al cliente.",
        },
      },
    },
    {
      id: "especialitzacio",
      h: { ca: "Especialització B2B: de la indústria a les sales blanques", es: "Especialización B2B: de la industria a las salas blancas" },
      p: [
        {
          ca: "Al mateix temps que canviàvem per dins, també canviaven les necessitats dels clients. Per això ens hem especialitzat en la neteja per a empreses. Per a cada instal·lació dissenyem un pla de neteja, definim les rutes de treball, assessorem els responsables de l'espai, fem el seguiment de les actuacions i elaborem informes que ajuden a identificar millores.",
          es: "Al mismo tiempo que cambiábamos por dentro, también cambiaban las necesidades de los clientes. Por eso nos hemos especializado en la limpieza para empresas. Para cada instalación diseñamos un plan de limpieza, definimos las rutas de trabajo, asesoramos a los responsables del espacio, hacemos el seguimiento de las actuaciones y elaboramos informes que ayudan a identificar mejoras.",
        },
        {
          ca: "En entorns especialment delicats, com sales blanques, laboratoris o plantes industrials, verifiquem l'eficàcia de la neteja amb anàlisis microbiològiques als punts crítics, i treballem amb els protocols IFS i BRC per elaborar els plans i els registres de neteja.",
          es: "En entornos especialmente delicados, como salas blancas, laboratorios o plantas industriales, verificamos la eficacia de la limpieza con análisis microbiológicos en los puntos críticos, y trabajamos con los protocolos IFS y BRC para elaborar los planes y los registros de limpieza.",
        },
      ],
      callout: {
        ca: "El que més valoren els clients és la confiança: saber que, passi el que passi, hi serem. I això va més enllà de netejar: vol dir documentació, plans, control, gestió d'incidències i innovació constant.",
        es: "Lo que más valoran los clientes es la confianza: saber que, pase lo que pase, estaremos ahí. Y eso va más allá de limpiar: significa documentación, planes, control, gestión de incidencias e innovación constante.",
      },
    },
    {
      id: "certificacions",
      h: { ca: "Qualitat i medi ambient, certificats", es: "Calidad y medio ambiente, certificados" },
      p: [
        {
          ca: "Aquesta evolució ha anat acompanyada de les certificacions ISO 9001 de gestió de la qualitat i ISO 14001 de gestió ambiental. Més enllà del certificat, ens han ajudat a estructurar els processos, a fixar criteris de treball comuns i a reforçar la nostra responsabilitat en tots dos àmbits.",
          es: "Esta evolución ha ido acompañada de las certificaciones ISO 9001 de gestión de la calidad e ISO 14001 de gestión ambiental. Más allá del certificado, nos han ayudado a estructurar los procesos, a fijar criterios de trabajo comunes y a reforzar nuestra responsabilidad en ambos ámbitos.",
        },
      ],
      refs: [2, 3],
    },
    {
      id: "tecnologia",
      h: { ca: "Tecnologia al servei de l'equip", es: "Tecnología al servicio del equipo" },
      p: [
        {
          ca: "La segona generació també ha apostat per la tecnologia. Ja fem servir fregadores autònomes en instal·lacions industrials de clients i estem implantant agents digitals que automatitzen tasques com el control diari de la planificació i algunes gestions administratives. L'objectiu és clar: serveis més eficients i una feina més fàcil per als nostres professionals.",
          es: "La segunda generación también ha apostado por la tecnología. Ya utilizamos fregadoras autónomas en instalaciones industriales de clientes y estamos implantando agentes digitales que automatizan tareas como el control diario de la planificación y algunas gestiones administrativas. El objetivo es claro: servicios más eficientes y un trabajo más fácil para nuestros profesionales.",
        },
      ],
    },
    {
      id: "consultoria",
      h: { ca: "La consultoria, un nou horitzó", es: "La consultoría, un nuevo horizonte" },
      p: [
        {
          ca: "Trenta anys de coneixement acumulat obren noves portes. Una d'elles és la consultoria de neteja, que neix de les mateixes peticions dels clients: cada vegada més ens demanen que actuem com a consultors externs i que els ajudem a validar els seus processos, a preparar auditories o a definir protocols.",
          es: "Treinta años de conocimiento acumulado abren nuevas puertas. Una de ellas es la consultoría de limpieza, que nace de las propias peticiones de los clientes: cada vez más nos piden que actuemos como consultores externos y que les ayudemos a validar sus procesos, a preparar auditorías o a definir protocolos.",
        },
      ],
    },
    {
      id: "celebracio",
      h: { ca: "Una celebració per a tot l'equip", es: "Una celebración para todo el equipo" },
      p: [
        {
          ca: "Per commemorar l'aniversari, el dissabte 12 de desembre vam reunir gairebé tot l'equip en una jornada d'agraïment a totes les persones que han fet créixer Netgar. Va ser un dia per mirar enrere amb orgull i, alhora, per recordar que no ens podem quedar amb el que hem aconseguit.",
          es: "Para conmemorar el aniversario, el sábado 12 de diciembre reunimos a casi todo el equipo en una jornada de agradecimiento a todas las personas que han hecho crecer Netgar. Fue un día para mirar atrás con orgullo y, a la vez, para recordar que no podemos quedarnos con lo conseguido.",
        },
        {
          ca: "Gràcies a cada persona que forma o ha format part d'aquest equip, i a tots els clients que ens han confiat els seus espais durant aquests trenta anys. Seguim.",
          es: "Gracias a cada persona que forma o ha formado parte de este equipo, y a todos los clientes que nos han confiado sus espacios durante estos treinta años. Seguimos.",
        },
      ],
      figure: {
        src: "/media/real/netgar-30-anys-equip.jpg",
        alt: {
          ca: "L'equip de Netgar, amb les mans enlaire, a la trobada dels 30 anys",
          es: "El equipo de Netgar, con las manos en alto, en el encuentro de los 30 años",
        },
        caption: {
          ca: "L'equip de Netgar a la celebració dels 30 anys, el 12 de desembre de 2026.",
          es: "El equipo de Netgar en la celebración de los 30 años, el 12 de diciembre de 2026.",
        },
      },
    },
  ],
  takeaways: [
    { ca: "Netgar va néixer el 1996 com un projecte familiar a Olot i avui és un equip de 120 persones.", es: "Netgar nació en 1996 como un proyecto familiar en Olot y hoy es un equipo de 120 personas." },
    { ca: "La segona generació, la Iolanda i en Nil Linares, lidera l'empresa després d'un relleu progressiu.", es: "La segunda generación, Iolanda y Nil Linares, lidera la empresa tras un relevo progresivo." },
    { ca: "Especialització B2B, certificacions ISO 9001 i ISO 14001, tecnologia i consultoria marquen la nova etapa.", es: "Especialización B2B, certificaciones ISO 9001 e ISO 14001, tecnología y consultoría marcan la nueva etapa." },
  ],
  references: [
    {
      label: "Diari de Girona (18/12/2026)",
      detail: {
        ca: "«De pares a fills: els 30 anys de l'empresa olotina Netgar», per Jaume Puig.",
        es: "«De pares a fills: els 30 anys de l'empresa olotina Netgar», por Jaume Puig.",
      },
      href: "https://www.diaridegirona.cat/economia/2026/12/18/neteja-empreses-olot-netgar-bc-137496738.html",
    },
    REF.iso9001,
    REF.iso14001,
  ],
  related: [
    { to: "/qui-som", label: { ca: "L'equip i la nostra història", es: "El equipo y nuestra historia" } },
    { to: "/consultoria", label: { ca: "Consultoria de neteja", es: "Consultoría de limpieza" } },
    { to: "/sostenibilitat", label: { ca: "Compromís ambiental i ISO 14001", es: "Compromiso ambiental e ISO 14001" } },
  ],
};
