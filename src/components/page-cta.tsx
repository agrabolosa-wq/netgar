import { ArrowUpRight, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";

export function PageCta() {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return (
    <section className="page-cta">
      <div className="home-shell">
        <div className="page-cta-card">
          <span className="page-cta-spark page-cta-spark-lg" aria-hidden="true" />
          <span className="page-cta-spark page-cta-spark-sm" aria-hidden="true" />
          <div className="page-cta-copy">
            <h2>{ca ? "Cuidem el teu espai. Parlem?" : "Cuidamos tu espacio. ¿Hablamos?"}</h2>
            <p>
              {ca
                ? "T’escoltem, t’assessorem i t’acompanyem per trobar la millor solució per al teu negoci."
                : "Te escuchamos, te asesoramos y te acompañamos para encontrar la mejor solución para tu negocio."}
            </p>
          </div>
          <div className="page-cta-actions">
            <Link to="/contacte" className="page-cta-primary">
              {ca ? "Sol·licita una visita" : "Solicita una visita"}
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <a href="tel:+34972266129" className="page-cta-secondary">
              <Phone aria-hidden="true" />
              972 26 61 29
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
