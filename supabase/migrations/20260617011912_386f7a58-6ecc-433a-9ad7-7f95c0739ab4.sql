CREATE TABLE public.job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  age integer,
  gender text,
  address text,
  field_of_interest text NOT NULL,
  message text,
  cv_path text,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT, SELECT ON public.job_applications TO authenticated;
GRANT ALL ON public.job_applications TO service_role;

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can manage job applications"
  ON public.job_applications
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated staff can read job applications"
  ON public.job_applications
  FOR SELECT
  TO authenticated
  USING (true);

-- Storage policies for the private cv-uploads bucket
GRANT ALL ON storage.objects TO service_role;

CREATE POLICY "Anonymous visitors can upload CVs"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'cv-uploads');

CREATE POLICY "Authenticated staff can read CVs"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'cv-uploads');

CREATE POLICY "Service role can manage CVs"
  ON storage.objects
  FOR ALL
  TO service_role
  USING (bucket_id = 'cv-uploads')
  WITH CHECK (bucket_id = 'cv-uploads');

CREATE POLICY "Allow public to read cv-uploads bucket"
  ON storage.buckets
  FOR SELECT
  TO anon
  USING (id = 'cv-uploads');