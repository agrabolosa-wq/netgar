import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";

type ImpactNumbersProps = { ca: boolean };

export function ImpactNumbers({ ca }: ImpactNumbersProps) {
  const metrics = ca
    ? [
        {
          number: "+200",
          label: "Empreses confien en nosaltres.",
          description: "Més de 200 empreses de sectors clau confien en el nostre servei cada dia.",
          cta: "Descobrir sectors",
          to: "/solucions" as const,
        },
        {
          number: "+110",
          label: "Professionals fan possible Netgar.",
          description: "Un equip estable, format i coordinat per garantir la qualitat de cada intervenció.",
          cta: "Conèixer l’equip",
          to: "/qui-som" as const,
        },
        {
          number: "30",
          label: "Anys d’experiència al territori.",
          description: "30 anys oferint solucions de neteja professional. Coneix el nostre recorregut.",
          cta: "Veure trajectòria",
          to: "/qui-som" as const,
        },
      ]
    : [
        {
          number: "+200",
          label: "Empresas confían en nosotros.",
          description: "Más de 200 empresas de sectores clave confían en nuestro servicio cada día.",
          cta: "Descubrir sectores",
          to: "/solucions" as const,
        },
        {
          number: "+110",
          label: "Profesionales hacen posible Netgar.",
          description: "Un equipo estable, formado y coordinado para garantizar la calidad de cada intervención.",
          cta: "Conocer el equipo",
          to: "/qui-som" as const,
        },
        {
          number: "30",
          label: "Años de experiencia en el territorio.",
          description: "30 años ofreciendo soluciones de limpieza profesional. Conoce nuestro recorrido.",
          cta: "Ver trayectoria",
          to: "/qui-som" as const,
        },
      ];

  return (
    <section className="impact-story border-y border-border bg-background" aria-label={ca ? "Netgar en xifres" : "Netgar en cifras"}>
      <div className="impact-inner home-shell">
        <div className="impact-metrics">
          {metrics.map((metric, index) => (
            <Reveal key={metric.number} delay={index * 90}>
              <Link to={metric.to} className="impact-metric group">
                <div className="impact-metric-heading">
                  <span>{ca ? "Dada" : "Dato"} 0{index + 1}</span>
                  <i aria-hidden="true" />
                </div>
                <strong className="impact-number">{metric.number}</strong>
                <p className="impact-label">{metric.label}</p>
                <div className="impact-metric-reveal">
                  <div>
                    <p>{metric.description}</p>
                    <span className="impact-metric-cta">
                      {metric.cta}
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </div>
                </div>

              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="impact-certification">
          <div>
            <span>{ca ? "Certificacions" : "Certificaciones"}</span>
            <strong>ISO 9001 · ISO 14001</strong>
          </div>
          <p>{ca ? "Qualitat i gestió ambiental certificades." : "Calidad y gestión ambiental certificadas."} <ArrowUpRight aria-hidden="true" /></p>
        </Reveal>
      </div>
    </section>
  );
}