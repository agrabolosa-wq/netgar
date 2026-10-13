import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { AmbientDecor } from "@/components/ambient-decor";
import { PageCta } from "@/components/page-cta";
import { CandidaturaForm } from "@/components/candidatura-form";
import { useLanguage } from "@/lib/i18n";
import type { JobOffer } from "@/lib/job-offers";

export function TreballaAmbNosaltresPage({ offers }: { offers: JobOffer[] }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return <>
    <section className="contact-hero relative overflow-hidden">
      <AmbientDecor variant="b" />
      <div className="home-shell relative z-10 py-20 md:py-28 lg:py-32">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">Netgar · Olot, Girona</p>
          <h1 className="page-title mt-8">
            {ca ? "La feina ben feta comença" : "El trabajo bien hecho empieza"} <span className="text-primary">{ca ? "per les persones." : "por las personas."}</span>
          </h1>
          <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
            {ca
              ? "Som més de cent persones que cada dia deixem un espai millor del que ens hem trobat. Si t'agrada l'ofici, aquí hi ha lloc per a tu."
              : "Somos más de cien personas que cada día dejan un espacio mejor del que encontraron. Si te gusta el oficio, aquí hay sitio para ti."}
          </p>
        </Reveal>
      </div>
    </section>

    <section className="contact-paths">
      <div className="home-shell">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">{ca ? "Ofertes de feina" : "Ofertas de trabajo"}</p>
          <h2 className="section-title mt-6">{ca ? "Ofertes obertes." : "Ofertas abiertas."}</h2>
        </Reveal>
        {offers.length > 0 ? (
          <div className="contact-value-grid mt-14">
            {offers.map((offer, index) => (
              <Reveal key={offer.id} delay={index * 90}>
                <article className="contact-value">
                  <BriefcaseBusiness aria-hidden="true" />
                  <h3>{offer.title[lang]}</h3>
                  <p className="text-primary">{[offer.area[lang], offer.location[lang], offer.jornada].filter(Boolean).join(" · ")}</p>
                  <p>{offer.text[lang]}</p>
                  <Button asChild variant="editorial" className="mt-6">
                    <Link to="/contacta/treballa-amb-nosaltres/$id" params={{ id: offer.id }}>{ca ? "Veure l'oferta" : "Ver la oferta"}<ArrowUpRight /></Link>
                  </Button>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={120} className="mt-10 max-w-2xl">
            <p className="text-base leading-8 text-muted-foreground">
              {ca
                ? "Ara mateix no tenim cap oferta oberta. Les vacants es cobreixen sovint amb candidatures que ja teníem guardades: deixa'ns la teva a continuació."
                : "Ahora mismo no tenemos ninguna oferta abierta. Las vacantes se cubren a menudo con candidaturas que ya teníamos guardadas: déjanos la tuya a continuación."}
            </p>
            <a href="mailto:netgar@netgar.com" className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
              <Mail aria-hidden="true" />netgar@netgar.com
            </a>
          </Reveal>
        )}
        <div id="candidatura" className="mt-20">
          <CandidaturaForm />
        </div>
      </div>
    </section>

    <PageCta />
  </>;
}

export function OfertaDetailPage({ offer }: { offer: JobOffer }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  return <>
    <section className="contact-hero relative overflow-hidden">
      <AmbientDecor variant="b" />
      <div className="home-shell relative z-10 py-20 md:py-28">
        <Reveal className="max-w-3xl">
          <Link to="/contacta/treballa-amb-nosaltres" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft aria-hidden="true" className="size-4" />{ca ? "Totes les ofertes" : "Todas las ofertas"}
          </Link>
          <p className="section-kicker mt-8">{[offer.area[lang], offer.location[lang], offer.jornada].filter(Boolean).join(" · ")}</p>
          <h1 className="page-title mt-6">{offer.title[lang]}</h1>
          <p className="mt-9 max-w-xl whitespace-pre-line text-lg leading-8 text-muted-foreground">{offer.text[lang]}</p>
          {offer.requisits[lang] && <>
            <h2 className="mt-12 text-xl font-medium">{ca ? "Què busquem" : "Qué buscamos"}</h2>
            <p className="mt-4 max-w-xl whitespace-pre-line leading-8 text-muted-foreground">{offer.requisits[lang]}</p>
          </>}
        </Reveal>
      </div>
    </section>
    <section className="contact-paths">
      <div className="home-shell">
        <CandidaturaForm
          oferta={offer.title.ca}
          title={ca ? "Candidata't a aquesta oferta" : "Preséntate a esta oferta"}
          text={ca ? "Revisarem la teva candidatura i et contactarem si el teu perfil encaixa amb el lloc." : "Revisaremos tu candidatura y te contactaremos si tu perfil encaja con el puesto."}
        />
      </div>
    </section>
  </>;
}
