import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MAX_CV = 5 * 1024 * 1024;
const CV_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const fieldsSchema = z.object({
  nom: z.string().trim().min(1).max(150),
  telefon: z.string().trim().min(1).max(40),
  email: z.string().trim().email().max(255),
  poblacio: z.string().trim().min(1).max(120),
  area: z.string().trim().min(1).max(150),
  disponibilitat: z.string().trim().min(1).max(80),
  missatge: z.string().trim().min(1).max(3000),
  oferta: z.string().trim().min(1).max(200),
});

export const submitCandidatura = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => {
    if (!(data instanceof FormData)) throw new Error("Invalid input");
    const fields = fieldsSchema.parse(
      Object.fromEntries([...data.entries()].filter(([, v]) => typeof v === "string")),
    );
    if (data.get("privacitat") !== "true") throw new Error("Privacy not accepted");
    const cv = data.get("cv");
    if (!(cv instanceof File) || cv.size === 0 || cv.size > MAX_CV) throw new Error("Invalid CV");
    const ext = cv.name.split(".").pop()?.toLowerCase() ?? "";
    if (!CV_TYPES[ext]) throw new Error("Invalid CV type");
    return { fields, cv, ext };
  })
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { fields, cv, ext } = data;
    const path = `candidatures/${crypto.randomUUID()}.${ext}`;
    const up = await supabaseAdmin.storage
      .from("cvs")
      .upload(path, await cv.arrayBuffer(), { contentType: CV_TYPES[ext] ?? "application/octet-stream", upsert: false });
    if (up.error) {
      console.error("CV upload failed", up.error.message);
      return { ok: false as const };
    }
    const { error } = await supabaseAdmin.from("candidatures").insert({
      nom: fields.nom, telefon: fields.telefon, email: fields.email, poblacio: fields.poblacio,
      area: fields.area, disponibilitat: fields.disponibilitat, experiencia: fields.missatge,
      oferta: fields.oferta, cv_path: path, privacitat_acceptada: true,
    });
    if (error) {
      console.error("Candidature insert failed", error.message);
      await supabaseAdmin.storage.from("cvs").remove([path]);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
