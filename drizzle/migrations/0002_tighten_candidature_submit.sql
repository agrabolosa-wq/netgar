DROP POLICY IF EXISTS "Anyone can submit a candidature" ON public.candidatures;
CREATE POLICY "Anyone can submit a candidature" ON public.candidatures
FOR INSERT TO anon, authenticated
WITH CHECK (
  estat = 'Nova'
  AND privacitat_acceptada = true
  AND char_length(btrim(nom)) BETWEEN 1 AND 150
  AND char_length(btrim(telefon)) BETWEEN 1 AND 40
  AND char_length(email) BETWEEN 3 AND 255 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(poblacio)) BETWEEN 1 AND 120
  AND char_length(btrim(area)) BETWEEN 1 AND 150
  AND char_length(btrim(disponibilitat)) BETWEEN 1 AND 80
  AND char_length(btrim(experiencia)) BETWEEN 1 AND 3000
  AND char_length(btrim(oferta)) BETWEEN 1 AND 200
  AND cv_path ~ '^candidatures/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|doc|docx)$'
);

DROP POLICY IF EXISTS "Anyone can upload a CV" ON storage.objects;
CREATE POLICY "Anyone can upload a CV" ON storage.objects
FOR INSERT TO anon, authenticated
WITH CHECK (
  bucket_id = 'cvs'
  AND name ~ '^candidatures/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|doc|docx)$'
);