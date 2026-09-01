import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Instagram, Linkedin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage, t } from "@/lib/i18n";
import logo from "@/assets/netgar-logo.png.asset.json";

const links = [
  ["/qui-som", { ca: "Qui som", es: "Quiénes somos" }], ["/solucions", { ca: "Solucions", es: "Soluciones" }],
  ["/sostenibilitat", { ca: "Sostenibilitat", es: "Sostenibilidad" }], ["/metode-netgar", { ca: "Mètode Netgar", es: "Método Netgar" }],
  ["/actualitat", { ca: "Actualitat", es: "Actualidad" }],
] as const;

export function Header() {
  const { lang, setLang } = useLanguage(); const [open, setOpen] = useState(false); const [compact, setCompact] = useState(false);
  useEffect(() => {
    const updateHeader = () => setCompact(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);
  return <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 transition-colors duration-500">
    <div className={`home-shell flex items-center justify-between gap-5 transition-[height] duration-500 ease-out ${compact ? "h-[68px]" : "h-[78px]"}`}>
      <Link to="/" aria-label="Netgar — inici" className="shrink-0"><img src={logo.url} alt="Netgar, neteja professional" className={`w-auto transition-[height] duration-500 ease-out ${compact ? "h-11" : "h-[50px]"}`} /></Link>
      <nav className="hidden items-center gap-8 xl:flex" aria-label="Navegació principal">
        {links.map(([to, label]) => to === "/solucions" ? <div key={to} className="group relative flex h-full items-center"><Link to={to} className="nav-line flex items-center gap-1 py-2 text-[14px] font-medium text-foreground transition-colors hover:text-primary">{t(label, lang)} <ChevronDown className="size-3 transition-transform duration-300 group-hover:rotate-180" /></Link><div className={`invisible absolute left-1/2 w-72 -translate-x-1/2 border border-border bg-background p-6 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 ${compact ? "top-[51px]" : "top-[56px]"}`}><p className="mb-3 text-xs uppercase text-primary">{lang === "ca" ? "Solucions" : "Soluciones"}</p><Link to="/solucions" hash="sectors" className="block border-b border-border py-3 text-sm hover:text-primary">{lang === "ca" ? "Sectors" : "Sectores"}</Link><Link to="/solucions" hash="serveis" className="block py-3 text-sm hover:text-primary">{lang === "ca" ? "Serveis tècnics" : "Servicios técnicos"}</Link></div></div> : <Link key={to} to={to} activeProps={{ className: "text-primary" }} className="nav-line py-2 text-[14px] font-medium text-foreground transition-colors hover:text-primary">{t(label, lang)}</Link>)}
      </nav>
      <div className="hidden items-center gap-5 xl:flex"><div className="flex border-r border-border pr-5 text-xs font-semibold" aria-label="Idioma"><button onClick={() => setLang("ca")} className={lang === "ca" ? "text-primary" : "text-muted-foreground"}>CA</button><span className="px-2 text-border">/</span><button onClick={() => setLang("es")} className={lang === "es" ? "text-primary" : "text-muted-foreground"}>ES</button></div><Button asChild variant="editorial" className="h-11 px-6 text-[14px]"><Link to="/contacte">{lang === "ca" ? "Parlem" : "Hablemos"} <ArrowUpRight /></Link></Button></div>
      <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Tancar menú" : "Obrir menú"} className="text-primary xl:hidden">{open ? <X /> : <Menu />}</Button>
    </div>
    {open && <div className="border-t border-border bg-background px-6 py-8 xl:hidden"><nav className="flex flex-col gap-5">{links.map(([to,label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="text-lg font-medium">{t(label,lang)}</Link>)}<Link to="/contacte" onClick={() => setOpen(false)} className="text-lg font-semibold text-primary">{lang === "ca" ? "Parlem ↗" : "Hablemos ↗"}</Link></nav><div className="mt-8 flex gap-4 text-sm"><button onClick={() => setLang("ca")} className={lang === "ca" ? "text-primary" : "text-muted-foreground"}>Català</button><button onClick={() => setLang("es")} className={lang === "es" ? "text-primary" : "text-muted-foreground"}>Castellano</button></div></div>}
  </header>;
}

export function Footer() { const { lang } = useLanguage(); return <footer className="border-t border-border bg-surface py-20 md:py-24"><div className="home-shell grid gap-14 md:grid-cols-[1.35fr_1fr_1fr]"><div><img src={logo.url} alt="Netgar" className="h-16 w-auto"/><p className="mt-7 max-w-sm text-base leading-7 text-muted-foreground">{lang === "ca" ? "Neteja professional, gestió rigorosa i resposta àgil des d’Olot." : "Limpieza profesional, gestión rigurosa y respuesta ágil desde Olot."}</p></div><nav className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">{links.map(([to,label])=><Link key={to} to={to} className="nav-line w-fit pb-1 hover:text-primary">{t(label,lang)}</Link>)}</nav><address className="not-italic text-sm leading-8 text-muted-foreground"><p>C/ Terrassa 31<br/>17800 Olot (Girona)</p><a href="mailto:netgar@netgar.com" className="text-foreground hover:text-primary">netgar@netgar.com</a><p>{lang === "ca" ? "Telèfon: pendent" : "Teléfono: pendiente"}</p><div className="mt-6 flex items-center gap-4"><a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"><Linkedin className="size-[18px]" /></a><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"><Instagram className="size-[18px]" /></a></div></address></div><div className="home-shell mt-16 flex flex-wrap justify-between gap-4 border-t border-border pt-7 text-xs text-muted-foreground"><p>© 2026 Netgar</p><div className="flex flex-wrap gap-6"><Link to="/privacitat" className="hover:text-primary">{lang === "ca" ? "Privacitat" : "Privacidad"}</Link><Link to="/avis-legal" className="hover:text-primary">{lang === "ca" ? "Avís legal" : "Aviso legal"}</Link><Link to="/politica-cookies" className="hover:text-primary">Cookies</Link><button onClick={()=>window.dispatchEvent(new Event("netgar:open-cookie-settings"))} className="hover:text-primary">{lang === "ca" ? "Configurar cookies" : "Configurar cookies"}</button></div></div></footer> }