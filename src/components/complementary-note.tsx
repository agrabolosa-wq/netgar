import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

/** Shown on every /serveis/* page: these services are add-ons to a recurring cleaning contract, not standalone offers. */
export function ComplementaryNote() {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  return (
    <section className="home-shell">
      <div className="complementary-note">
        <p className="section-kicker">{ca ? "Servei complementari" : "Servicio complementario"}</p>
        <p className="complementary-note-text">
          {ca
            ? "No l'oferim com un servei aïllat: forma part del pla de neteja integral dels clients amb qui treballem de manera recurrent. Si ja netegem les vostres oficines o la vostra planta, l'afegim al mateix pla, amb el mateix equip de coordinació."
            : "No lo ofrecemos como un servicio aislado: forma parte del plan de limpieza integral de los clientes con quienes trabajamos de forma recurrente. Si ya limpiamos vuestras oficinas o vuestra planta, lo añadimos al mismo plan, con el mismo equipo de coordinación."}
        </p>
        <Link to="/sectors" className="home-text-link">{ca ? "Veure la neteja per sectors" : "Ver la limpieza por sectores"}<ArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
