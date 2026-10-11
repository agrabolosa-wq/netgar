import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";

type ImpactNumbersProps = { ca: boolean };

export function ImpactNumbers({ ca }: ImpactNumbersProps) {
  const metrics = ca
    ? [
        {
          number: "+200",
          label: "Empreses",
          description: "Més de 200 empreses de sectors clau confien en el nostre servei cada dia.",
          cta: "Qui som",
          to: "/qui-som" as const,
        },
        {
          number: "+110",
          label: "Professionals",
          description: "Un equip estable, format i coordinat per garantir la qualitat de cada intervenció.",
          cta: "Mètode Netgar",
          to: "/metode-netgar" as const,
        },
        {
          number: "30",
          label: "Anys",
          description: "Tres dècades d’experiència oferint solucions de neteja professional.",
          cta: "Solucions",
          to: "/solucions" as const,
        },
        {
          number: "ISO 9001 · ISO 14001",
          label: "Certificacions",
          description: "Qualitat i gestió ambiental certificades.",
          cta: "Sostenibilitat",
          to: "/sostenibilitat" as const,
        },
      ]
    : [
        {
          number: "+200",
          label: "Empresas",
          description: "Más de 200 empresas de sectores clave confían en nuestro servicio cada día.",
          cta: "Quiénes somos",
          to: "/qui-som" as const,
        },
        {
          number: "+110",
          label: "Profesionales",
          description: "Un equipo estable, formado y coordinado para garantizar la calidad de cada intervención.",
          cta: "Método Netgar",
          to: "/metode-netgar" as const,
        },
        {
          number: "30",
          label: "Años",
          description: "Tres décadas de experiencia ofreciendo soluciones de limpieza profesional.",
          cta: "Soluciones",
          to: "/solucions" as const,
        },
        {
          number: "ISO 9001 · ISO 14001",
          label: "Certificaciones",
          description: "Calidad y gestión ambiental certificadas.",
          cta: "Sostenibilidad",
          to: "/sostenibilitat" as const,
        },
      ];

  return (
    <section className="impact-strip" aria-label={ca ? "Netgar en xifres" : "Netgar en cifras"}>
      <div className="impact-strip-inner">
        {metrics.map((metric, index) => (
          <Reveal key={metric.number} delay={index * 90} className="impact-strip-cell-wrap">
            <Link to={metric.to} className="impact-strip-cell group">
              <div className="impact-strip-default">
                <strong>{metric.number}</strong>
                <span>{metric.label}</span>
              </div>
              <div className="impact-strip-reveal">
                <p>{metric.description}</p>
                <span>
                  {metric.cta}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
