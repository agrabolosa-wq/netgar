import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";

type ImpactNumbersProps = { ca: boolean };

export function ImpactNumbers({ ca }: ImpactNumbersProps) {
  const metrics = ca
    ? [
        { number: "+200", label: "Empreses confien en nosaltres." },
        { number: "+110", label: "Professionals fan possible Netgar." },
        { number: "30", label: "Anys d’experiència al territori." },
      ]
    : [
        { number: "+200", label: "Empresas confían en nosotros." },
        { number: "+110", label: "Profesionales hacen posible Netgar." },
        { number: "30", label: "Años de experiencia en el territorio." },
      ];

  return (
    <section className="impact-story" aria-label={ca ? "Netgar en xifres" : "Netgar en cifras"}>
      <div className="impact-inner home-shell">
        <Reveal className="impact-visit">
          <span className="impact-visit-line" aria-hidden="true" />
          <Link to="/contacte" hash="sollicitud-visita" className="impact-visit-link group">
            <span>{ca ? "Accés directe" : "Acceso directo"}</span>
            <strong>{ca ? "Sol·licita una visita" : "Solicita una visita"}</strong>
            <i aria-hidden="true"><ArrowDown /></i>
          </Link>
        </Reveal>

        <div className="impact-metrics">
          {metrics.map((metric, index) => (
            <Reveal key={metric.number} delay={index * 90} className="impact-metric">
              <div className="impact-metric-heading">
                <span>{ca ? "Dada" : "Dato"} 0{index + 1}</span>
                <i aria-hidden="true" />
              </div>
              <strong className="impact-number">{metric.number}</strong>
              <p>{metric.label}</p>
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