import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/lib/i18n";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; updatedAt: string; version: 1 };
const STORAGE_KEY = "netgar-cookie-consent";

function saveConsent(analytics: boolean, marketing: boolean) {
  const value: Consent = { necessary: true, analytics, marketing, updatedAt: new Date().toISOString(), version: 1 };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("netgar:consent", { detail: value }));
}

export function CookieConsent() {
  const { lang } = useLanguage(); const ca = lang === "ca";
  const [visible, setVisible] = useState(false); const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false); const [marketing, setMarketing] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
    else try { const parsed = JSON.parse(stored) as Consent; setAnalytics(Boolean(parsed.analytics)); setMarketing(Boolean(parsed.marketing)); } catch { setVisible(true); }
    const reopen = () => { setVisible(true); setSettings(true); };
    window.addEventListener("netgar:open-cookie-settings", reopen);
    return () => window.removeEventListener("netgar:open-cookie-settings", reopen);
  }, []);
  const finish = (a: boolean, m: boolean) => { saveConsent(a,m); setVisible(false); setSettings(false); };
  return <>
    {visible && !settings && <section role="dialog" aria-modal="true" aria-labelledby="cookie-title" className="fixed inset-x-0 bottom-0 z-[90] border-t border-border bg-background p-5 shadow-2xl md:p-7">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><h2 id="cookie-title" className="text-xl font-medium">{ca?"Tu decideixes sobre les cookies":"Tú decides sobre las cookies"}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">{ca?"Utilitzem cookies necessàries per al funcionament del web. Només activarem analítica o màrqueting si ens dones permís. Pots canviar d’opinió quan vulguis.":"Utilizamos cookies necesarias para el funcionamiento de la web. Solo activaremos analítica o marketing si nos das permiso. Puedes cambiar de opinión cuando quieras."} <Link to="/politica-cookies" className="text-primary underline underline-offset-4">{ca?"Més informació":"Más información"}</Link>.</p></div><div className="flex flex-wrap gap-3"><Button variant="outline" onClick={()=>finish(false,false)}>{ca?"Rebutjar":"Rechazar"}</Button><Button variant="outline" onClick={()=>setSettings(true)}>{ca?"Configurar":"Configurar"}</Button><Button variant="editorial" onClick={()=>finish(true,true)}>{ca?"Acceptar totes":"Aceptar todas"}</Button></div></div>
    </section>}
    <Dialog open={visible && settings} onOpenChange={(open)=>{ if(!open){setSettings(false);setVisible(true);} }}><DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl"><DialogHeader><DialogTitle>{ca?"Preferències de privacitat":"Preferencias de privacidad"}</DialogTitle><DialogDescription>{ca?"Tria quines categories autoritzes. Les necessàries sempre estan actives.":"Elige qué categorías autorizas. Las necesarias siempre están activas."}</DialogDescription></DialogHeader><div className="divide-y divide-border border-y border-border">
      <ConsentRow title={ca?"Necessàries":"Necesarias"} text={ca?"Permeten recordar la teva elecció i prestar les funcions bàsiques del web.":"Permiten recordar tu elección y prestar las funciones básicas de la web."} checked disabled onChange={()=>undefined}/>
      <ConsentRow title={ca?"Analítiques":"Analíticas"} text={ca?"Mesuren l’ús del web de manera agregada. No es carregaran fins que les acceptis.":"Miden el uso de la web de forma agregada. No se cargarán hasta que las aceptes."} checked={analytics} onChange={setAnalytics}/>
      <ConsentRow title={ca?"Màrqueting":"Marketing"} text={ca?"Permeten mesurar campanyes o personalitzar comunicacions. No es carregaran fins que les acceptis.":"Permiten medir campañas o personalizar comunicaciones. No se cargarán hasta que las aceptes."} checked={marketing} onChange={setMarketing}/>
    </div><div className="flex flex-col gap-3 sm:flex-row sm:justify-end"><Button variant="outline" onClick={()=>finish(false,false)}>{ca?"Rebutjar totes":"Rechazar todas"}</Button><Button variant="editorial" onClick={()=>finish(analytics,marketing)}>{ca?"Desar preferències":"Guardar preferencias"}</Button></div></DialogContent></Dialog>
  </>;
}

function ConsentRow({title,text,checked,disabled,onChange}:{title:string;text:string;checked:boolean;disabled?:boolean;onChange:(v:boolean)=>void}) { return <div className="flex gap-4 py-5"><Checkbox aria-label={title} checked={checked} disabled={disabled} onCheckedChange={(v)=>onChange(v===true)} className="mt-1"/><div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div></div> }