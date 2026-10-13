import { ArrowUpRight, BriefcaseBusiness, Mail, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { AmbientDecor } from "@/components/ambient-decor";
import { PageCta } from "@/components/page-cta";
import { useLanguage, type Language } from "@/lib/i18n";

type Bilingual = Record<Language, string>;

type Offer = {
  id: string;
  title: Bilingual;
  area: Bilingual;
  location: Bilingual;
  text: Bilingual;
};

// Quan hi hagi ofertes obertes, afegeix-les aquí: es llisten automàticament.
const offers: Offer[] = [];

export function TreballaAmbNosaltresPage() {
  const { lang } = useLanguage();
  const ca = lang === "ca";

  return <>
    <section className="contact-hero relative overflow-hidden">
      <AmbientDecor variant="b" />
      <div className="home-shell relative z-10 py-20 md:py-28 lg:py-32">
        <Reveal className="max-w-3xl">
          <p className="section-kicker">{ca ? "Netgar · Olot, Girona" : "Netgar · Olot, Girona"}</p>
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
                  <p className="text-primary">{offer.area[lang]} · {offer.location[lang]}</p>
                  <p>{offer.text[lang]}</p>
                  <Button asChild variant="editorial" className="mt-6"><Link to="/contacte" hash="uneix-te">{ca ? "Enviar candidatura" : "Enviar candidatura"}<ArrowUpRight /></Link></Button>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={120} className="mt-14">
            <div className="contact-join-form-wrap">
              <div className="contact-join-intro">
                <BriefcaseBusiness aria-hidden="true" />
                <h3>{ca ? "Ara mateix no tenim cap oferta oberta" : "Ahora mismo no tenemos ninguna oferta abierta"}</h3>
                <p>
                  {ca
                    ? "Les vacants que obrim es cobreixen sovint amb candidatures que ja teníem guardades. Deixa'ns la teva i et contactem quan hi hagi una vacant que encaixi amb el teu perfil i la teva zona."
                    : "Las vacantes que abrimos se cubren a menudo con candidaturas que ya teníamos guardadas. Déjanos la tuya y te contactamos cuando haya una vacante que encaje con tu perfil y tu zona."}
                </p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <Button asChild variant="editorial" size="lg">
                  <Link to="/contacte" hash="uneix-te">
                    <Send aria-hidden="true" />
                    {ca ? "Enviar la meva candidatura" : "Enviar mi candidatura"}
                  </Link>
                </Button>
                <a href="mailto:netgar@netgar.com" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Mail aria-hidden="true" />netgar@netgar.com
                </a>
                <p className="text-xs text-muted-foreground">{ca ? "També pots trucar al 972 26 61 29." : "También puedes llamar al 972 26 61 29."}</p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>

    <PageCta />
  </>;
}
