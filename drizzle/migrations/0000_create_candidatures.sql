CREATE TABLE public.candidatures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nom text NOT NULL CHECK (char_length(nom) BETWEEN 1 AND 150),
  telefon text NOT NULL CHECK (char_length(telefon) BETWEEN 1 AND 40),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  poblacio text NOT NULL CHECK (char_length(poblacio) BETWEEN 1 AND 120),
  area text NOT NULL CHECK (char_length(area) BETWEEN 1 AND 150),
  disponibilitat text NOT NULL CHECK (char_length(disponibilitat) BETWEEN 1 AND 80),
  experiencia text NOT NULL CHECK (char_length(experiencia) BETWEEN 1 AND 3000),
  oferta text NOT NULL DEFAULT 'Candidatura espontània' CHECK (char_length(oferta) BETWEEN 1 AND 200),
  cv_path text NOT NULL CHECK (char_length(cv_path) BETWEEN 1 AND 300),
  privacitat_acceptada boolean NOT NULL DEFAULT true CHECK (privacitat_acceptada),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.candidatures TO anon, authenticated;
GRANT ALL ON public.candidatures TO service_role;
ALTER TABLE public.candidatures ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a candidature" ON public.candidatures FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Anyone can upload a CV" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'cvs' AND (storage.foldername(name))[1] = 'candidatures');