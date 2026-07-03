-- Helper to atomically decrement seats_left only when seats remain
-- (used by the enroll-free edge function)

-- ============ contact_submissions ============
CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deny public read on contact_submissions"
  ON public.contact_submissions FOR SELECT TO anon, authenticated USING (false);

-- ============ newsletter ============
CREATE TABLE public.newsletter (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  whatsapp text,
  opted_in boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT newsletter_contact_required CHECK (email IS NOT NULL OR whatsapp IS NOT NULL)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.newsletter TO service_role;
ALTER TABLE public.newsletter ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deny public read on newsletter"
  ON public.newsletter FOR SELECT TO anon, authenticated USING (false);

-- ============ donor_wall (public read) ============
CREATE TABLE public.donor_wall (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name text NOT NULL,
  amount numeric(12,2),
  city text,
  show_on_wall boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.donor_wall TO anon, authenticated;
GRANT ALL ON public.donor_wall TO service_role;
ALTER TABLE public.donor_wall ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view consented donor wall entries"
  ON public.donor_wall FOR SELECT TO anon, authenticated USING (show_on_wall = true);

INSERT INTO public.donor_wall (display_name, show_on_wall) VALUES
  ('Md. Imtaiyazul Haque', true),
  ('Md. Faiyazul Haque', true);

-- ============ donation_pledges ============
CREATE TABLE public.donation_pledges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  whatsapp text,
  amount numeric(12,2),
  program text DEFAULT 'general',
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.donation_pledges TO service_role;
ALTER TABLE public.donation_pledges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deny public read on donation_pledges"
  ON public.donation_pledges FOR SELECT TO anon, authenticated USING (false);

-- ============ courses (public read of active) ============
CREATE TABLE public.courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  description text,
  duration text,
  fee numeric NOT NULL DEFAULT 0,
  fee_label text,
  seats_total integer NOT NULL DEFAULT 0,
  seats_left integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.courses TO anon, authenticated;
GRANT ALL ON public.courses TO service_role;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view active courses"
  ON public.courses FOR SELECT TO anon, authenticated USING (is_active = true);

INSERT INTO public.courses (title, category, description, duration, fee, fee_label, seats_total, seats_left) VALUES
  ('Tailoring & Stitching', 'Vocational', 'Master cutting, stitching and small-business basics for tailoring as a livelihood.', '3 months', 199, '₹199 / month', 40, 12),
  ('Spoken English Foundation', 'Academic', 'Build everyday spoken English confidence with daily practice and live sessions.', '4 months', 149, '₹149 / month', 60, 28),
  ('Basic Computer Literacy', 'Digital Skills', 'Learn typing, MS Office, email and safe internet use from scratch.', '2 months', 0, 'Free for scholarship holders', 50, 9),
  ('Mobile Repairing', 'Vocational', 'Hands-on training in mobile hardware, common faults and shop-ready repair skills.', '6 months', 299, '₹299 / month', 30, 18),
  ('Class 10 Maths Booster', 'Academic', 'Concept-first board prep with weekly tests and doubt-clearing sessions.', '5 months', 199, '₹199 / month', 80, 45),
  ('Digital Marketing Basics', 'Digital Skills', 'Intro to social media, content, ads and freelancing for first earnings.', '3 months', 249, '₹249 / month', 40, 22),
  ('Communication & Confidence', 'Life Skills', 'Public speaking, interviews and everyday confidence for students and freshers.', '2 months', 99, '₹99 / month', 50, 31),
  ('Financial Literacy for Students', 'Life Skills', 'Budgeting, savings, UPI safety and understanding bank accounts and loans.', '1 month', 0, 'Free', 100, 64);

-- ============ course_enrollments ============
CREATE TABLE public.course_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  email text NOT NULL,
  phone text,
  course_id uuid REFERENCES public.courses(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.course_enrollments TO service_role;
ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deny public read on course_enrollments"
  ON public.course_enrollments FOR SELECT TO anon, authenticated USING (false);

-- ============ scholarship_applications ============
CREATE TABLE public.scholarship_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  class text,
  family_income text,
  course_id uuid REFERENCES public.courses(id) ON DELETE SET NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scholarship_applications TO service_role;
ALTER TABLE public.scholarship_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Deny public read on scholarship_applications"
  ON public.scholarship_applications FOR SELECT TO anon, authenticated USING (false);

-- ============ atomic seat decrement (used by enroll-free) ============
CREATE OR REPLACE FUNCTION public.decrement_course_seat(_course_id uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  remaining integer;
BEGIN
  UPDATE public.courses
     SET seats_left = seats_left - 1
   WHERE id = _course_id
     AND is_active = true
     AND fee = 0
     AND seats_left > 0
  RETURNING seats_left INTO remaining;
  RETURN remaining; -- NULL if no row matched (seats full / paid / inactive)
END;
$$;
GRANT EXECUTE ON FUNCTION public.decrement_course_seat(uuid) TO service_role;