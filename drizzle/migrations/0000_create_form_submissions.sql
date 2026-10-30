CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.career_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  role text NOT NULL,
  portfolio_url text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Submissions are write-only for visitors: INSERT grant only, no SELECT,
-- so anonymous callers can never read anyone's submissions.
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
GRANT INSERT ON public.career_applications TO anon, authenticated;
GRANT ALL ON public.career_applications TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "visitors can submit contact inquiries"
  ON public.contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "visitors can submit job applications"
  ON public.career_applications FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX idx_contact_submissions_created_at
  ON public.contact_submissions (created_at DESC);
CREATE INDEX idx_career_applications_created_at
  ON public.career_applications (created_at DESC);