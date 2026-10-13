import { useState } from "react";
import { ArrowUpRight, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Reveal } from "@/components/reveal";
import { useLanguage } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";

const MAX_CV = 5 * 1024 * 1024;
const CV_EXT = ["pdf", "doc", "docx"];

type Props = {
  /** Títol de l'oferta. Si no n'hi ha, és una candidatura espontània. */
  oferta?: string;
  title?: string;
  text?: string;
  className?: string;
};

type Errors = Partial<Record<"nom" | "telefon" | "email" | "poblacio" | "area" | "disponibilitat" | "missatge" | "cv" | "privacitat" | "form", string>>;

export function CandidaturaForm({ oferta, title, text, className }: Props) {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const ofertaValue = oferta ?? "Candidatura espontània";

  const required = ca ? "Aquest camp és obligatori." : "Este campo es obligatorio.";
  const schema = z.object({
    nom: z.string().trim().min(1, required).max(150),
    telefon: z.string().trim().min(1, required).max(40),
    email: z.string().trim().min(1, required).email(ca ? "Introdueix un correu vàlid." : "Introduce un correo válido.").max(255),
    poblacio: z.string().trim().min(1, required).max(120),
    area: z.string().trim().min(1, required).max(150),
    disponibilitat: z.string().trim().min(1, required).max(80),
    missatge: z.string().trim().min(1, required).max(3000),
    oferta: z.string().trim().min(1).max(200),
  });

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const next: Errors = {};
    const parsed = schema.safeParse(Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")));
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
    }
    const cv = fd.get("cv");
    if (!(cv instanceof File) || cv.size === 0) next.cv = ca ? "Adjunta el teu CV." : "Adjunta tu CV.";
    else if (!CV_EXT.includes(cv.name.split(".").pop()?.toLowerCase() ?? "")) next.cv = ca ? "El CV ha de ser PDF o Word." : "El CV debe ser PDF o Word.";
    else if (cv.size > MAX_CV) next.cv = ca ? "El CV supera els 5 MB." : "El CV supera los 5 MB.";
    if (!privacy) next.privacitat = ca ? "Has d'acceptar la política de privacitat." : "Debes aceptar la política de privacidad.";
    setErrors(next);
    if (Object.keys(next).length || !parsed.success || !(cv instanceof File)) return;

    setSending(true);
    const ext = cv.name.split(".").pop()!.toLowerCase();
    const path = `candidatures/${crypto.randomUUID()}.${ext}`;
    const upload = await supabase.storage.from("cvs").upload(path, cv, { contentType: cv.type || "application/octet-stream", upsert: false });
    if (upload.error) {
      setSending(false);
      setErrors({ form: ca ? "No hem pogut pujar el CV. Torna-ho a provar." : "No hemos podido subir el CV. Vuelve a intentarlo." });
      return;
    }
    const d = parsed.data;
    const { error } = await supabase.from("candidatures").insert({
      nom: d.nom, telefon: d.telefon, email: d.email, poblacio: d.poblacio, area: d.area,
      disponibilitat: d.disponibilitat, experiencia: d.missatge, oferta: d.oferta, cv_path: path, privacitat_acceptada: true,
    });
    setSending(false);
    if (error) {
      setErrors({ form: ca ? "No hem pogut enviar la candidatura. Torna-ho a provar." : "No hemos podido enviar la candidatura. Vuelve a intentarlo." });
      return;
    }
    form.reset();
    setPrivacy(false);
    setSent(true);
  };

  const err = (key: keyof Errors) => errors[key] ? <span className="mt-2 block text-sm text-destructive" role="alert">{errors[key]}</span> : null;

  return (
    <Reveal delay={100} className={`contact-join-form-wrap ${className ?? ""}`}>
      <div className="contact-join-intro">
        <Users aria-hidden="true" />
        <h3>{title ?? (ca ? "Envia'ns la teva candidatura" : "Envíanos tu candidatura")}</h3>
        <p>{text ?? (ca ? "Guardem totes les candidatures i et contactem quan hi ha una vacant que encaixa amb el teu perfil i la teva zona." : "Guardamos todas las candidaturas y te contactamos cuando hay una vacante que encaja con tu perfil y tu zona.")}</p>
      </div>
      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <input type="hidden" name="oferta" value={ofertaValue} />
        <div className="contact-form-grid">
          <label>{ca ? "Nom i cognoms" : "Nombre y apellidos"}<input required className="form-field" name="nom" maxLength={150} />{err("nom")}</label>
          <label>{ca ? "Telèfon" : "Teléfono"}<input required type="tel" className="form-field" name="telefon" maxLength={40} />{err("telefon")}</label>
          <label>{ca ? "Correu electrònic" : "Correo electrónico"}<input required type="email" className="form-field" name="email" maxLength={255} />{err("email")}</label>
          <label>{ca ? "Població" : "Población"}<input required className="form-field" name="poblacio" maxLength={120} />{err("poblacio")}</label>
          <label>{ca ? "Àrea d'interès" : "Área de interés"}
            <select required className="form-field" name="area" defaultValue="">
              <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
              <option>{ca ? "Neteja d'oficines i edificis" : "Limpieza de oficinas y edificios"}</option>
              <option>{ca ? "Neteja industrial i alimentària" : "Limpieza industrial y alimentaria"}</option>
              <option>{ca ? "Serveis tècnics especialitzats" : "Servicios técnicos especializados"}</option>
              <option>{ca ? "Encarregat/da d'equip" : "Encargado/a de equipo"}</option>
              <option>{ca ? "Administració i oficina tècnica" : "Administración y oficina técnica"}</option>
            </select>
            {err("area")}
          </label>
          <label>{ca ? "Disponibilitat" : "Disponibilidad"}
            <select required className="form-field" name="disponibilitat" defaultValue="">
              <option value="" disabled>{ca ? "Selecciona una opció" : "Selecciona una opción"}</option>
              <option>{ca ? "Matins" : "Mañanas"}</option>
              <option>{ca ? "Tardes" : "Tardes"}</option>
              <option>{ca ? "Nits" : "Noches"}</option>
              <option>{ca ? "Jornada completa" : "Jornada completa"}</option>
              <option>{ca ? "Caps de setmana" : "Fines de semana"}</option>
            </select>
            {err("disponibilitat")}
          </label>
        </div>
        <label className="contact-form-full">{ca ? "Explica'ns breument la teva experiència" : "Cuéntanos brevemente tu experiencia"}<textarea required rows={4} className="form-field resize-none" name="missatge" maxLength={3000} />{err("missatge")}</label>
        <label className="contact-form-full">{ca ? "Adjunta el teu CV (PDF o Word, màxim 5 MB)" : "Adjunta tu CV (PDF o Word, máximo 5 MB)"}
          <input required type="file" name="cv" className="form-field file:mr-4 file:border-0 file:bg-transparent file:text-sm file:text-primary" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
          {err("cv")}
        </label>
        <label className="contact-check">
          <Checkbox checked={privacy} onCheckedChange={(v) => setPrivacy(v === true)} className="mt-0.5" />
          <span>
            {ca ? "He llegit i accepto la" : "He leído y acepto la"}{" "}
            <Link to="/privacitat" className="text-primary underline underline-offset-2">{ca ? "política de privacitat" : "política de privacidad"}</Link>.
          </span>
        </label>
        {err("privacitat")}
        <div className="contact-form-footer">
          <Button variant="editorial" size="lg" type="submit" disabled={sending}>{sending ? (ca ? "Enviant…" : "Enviando…") : (ca ? "Enviar candidatura" : "Enviar candidatura")}<ArrowUpRight /></Button>
          {sent && <p className="contact-sent" role="status">{ca ? "Hem rebut la teva candidatura. Gràcies per l'interès en Netgar." : "Hemos recibido tu candidatura. Gracias por el interés en Netgar."}</p>}
          {err("form")}
        </div>
      </form>
    </Reveal>
  );
}
