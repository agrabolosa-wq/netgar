import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { toJobOffer, type JobOffer } from "@/lib/job-offers";

const COLUMNS = "slug, titol_ca, titol_es, area_ca, area_es, ubicacio, jornada, descripcio_ca, descripcio_es, requisits_ca, requisits_es, data_publicacio";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const listActiveOffers = createServerFn({ method: "GET" }).handler(async (): Promise<JobOffer[]> => {
  const { data, error } = await publicClient().from("ofertes").select(COLUMNS).eq("activa", true).order("data_publicacio", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map(toJobOffer);
});

export const getActiveOffer = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ slug: z.string().min(1).max(120) }).parse(input))
  .handler(async ({ data }): Promise<JobOffer | null> => {
    const { data: row, error } = await publicClient().from("ofertes").select(COLUMNS).eq("activa", true).eq("slug", data.slug).maybeSingle();
    if (error) throw new Error(error.message);
    return row ? toJobOffer(row) : null;
  });
