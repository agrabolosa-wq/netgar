import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function PageCta() {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return (
    <section className="page-cta">
      <div className="home-shell">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-primary">
              {ca ? "Netgar · Olot" : "Netgar · Olot"}
            </p>
            <h2 className="mt-2 max-w-2xl text-2xl font-medium leading-snug md:text-3xl">
              {ca
                ? "Cuidem el teu espai. Parlem?"
                : "Cuidamos tu espacio. ¿Hablamos?"}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {ca
                ? "T’escoltem, t’assessorem i t’acompanyem per trobar la millor solució per al teu negoci."
                : "Te escuchamos, te asesoramos y te acompañamos para encontrar la mejor solución para tu negocio."}
            </p>
          </div>
          <Button asChild variant="editorial" size="lg">
            <Link to="/contacte">
              {ca ? "Sol·licita una visita" : "Solicita una visita"}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
