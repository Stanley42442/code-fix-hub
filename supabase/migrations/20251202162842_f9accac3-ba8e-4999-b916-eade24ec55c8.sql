-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- Create user_roles table for role management
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create function to check if user has a role (security definer to avoid recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- RLS policy: Users can see their own roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

-- Create site_content table for editable website content
CREATE TABLE public.site_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value TEXT NOT NULL DEFAULT '',
  section TEXT NOT NULL DEFAULT 'general',
  label TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on site_content
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Anyone can read site content (public website)
CREATE POLICY "Anyone can read site content"
ON public.site_content
FOR SELECT
USING (true);

-- Only admins can update site content
CREATE POLICY "Admins can update site content"
ON public.site_content
FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- Only admins can insert site content
CREATE POLICY "Admins can insert site content"
ON public.site_content
FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Only admins can delete site content
CREATE POLICY "Admins can delete site content"
ON public.site_content
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));

-- Create function to update timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_site_content_updated_at
BEFORE UPDATE ON public.site_content
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default content values
INSERT INTO public.site_content (key, value, section, label) VALUES
-- Hero Section
('hero_badge', 'Professional Code Remediation', 'hero', 'Badge Text'),
('hero_title_1', 'Stop Guessing.', 'hero', 'Title Part 1'),
('hero_title_2', 'Start Fixing.', 'hero', 'Title Part 2 (Highlighted)'),
('hero_description', 'Professional code remediation for business owners who need reliable, tested solutions—not guesswork. Get your website working flawlessly across every device and browser.', 'hero', 'Description'),
('hero_cta_primary', 'Start Your Fix Now', 'hero', 'Primary CTA Button'),
('hero_cta_secondary', 'View Services', 'hero', 'Secondary CTA Button'),
('hero_trust_1', 'AI-Assisted, Human-Vetted', 'hero', 'Trust Badge 1'),
('hero_trust_2', 'Quality Guaranteed', 'hero', 'Trust Badge 2'),
('hero_trust_3', 'Fast Turnaround', 'hero', 'Trust Badge 3'),

-- Services Section
('services_title', 'Expert Solutions for Your', 'services', 'Section Title'),
('services_title_highlight', 'Code Problems', 'services', 'Title Highlight'),
('services_subtitle', 'Every fix is tested across real devices and browsers to ensure flawless performance.', 'services', 'Subtitle'),

('service_1_title', 'Responsive & Cross-Browser Remediation', 'services', 'Service 1 Title'),
('service_1_description', 'Your website breaks on mobile? Display issues on Safari or Firefox? I diagnose and fix layout bugs, rendering inconsistencies, and device-specific failures with precision.', 'services', 'Service 1 Description'),

('service_2_title', 'Core Web Vitals Optimization', 'services', 'Service 2 Title'),
('service_2_description', 'Slow loading times hurt conversions and SEO rankings. I optimize your frontend code to improve LCP, FID, and CLS—delivering measurable performance gains.', 'services', 'Service 2 Description'),

('service_3_title', 'WCAG AA Accessibility Fixes', 'services', 'Service 3 Title'),
('service_3_description', 'Accessibility isn''t optional—it''s a legal and ethical requirement. I remediate your code to meet WCAG 2.1 Level AA standards for full compliance.', 'services', 'Service 3 Description'),

-- Process Section
('process_title', 'From Problem to', 'process', 'Section Title'),
('process_title_highlight', 'Solution', 'process', 'Title Highlight'),
('process_subtitle', 'A structured, transparent process that delivers reliable results every time.', 'process', 'Subtitle'),

('step_1_title', 'Submit Details via Secure Form', 'process', 'Step 1 Title'),
('step_1_subtitle', 'Define Scope', 'process', 'Step 1 Subtitle'),
('step_1_description', 'You provide the issue details, affected URLs, and desired outcomes through a structured intake form. This ensures clarity and eliminates miscommunication from the start.', 'process', 'Step 1 Description'),

('step_2_title', 'AI-Assisted Remediation & Vetting', 'process', 'Step 2 Title'),
('step_2_subtitle', 'Execution', 'process', 'Step 2 Subtitle'),
('step_2_description', 'I leverage advanced AI tools to rapidly identify root causes and generate solution candidates. Every line of code is then manually reviewed, tested, and validated by me—a human professional.', 'process', 'Step 2 Description'),

('step_3_title', 'Verified Deployment & Guarantee', 'process', 'Step 3 Title'),
('step_3_subtitle', 'Delivery', 'process', 'Step 3 Subtitle'),
('step_3_description', 'You receive clean, documented code with clear deployment instructions. I verify the fix in your environment and stand behind my work with a quality guarantee.', 'process', 'Step 3 Description'),

-- Guarantee Section
('guarantee_title', 'Trust &', 'guarantee', 'Section Title'),
('guarantee_title_highlight', 'Guarantee', 'guarantee', 'Title Highlight'),
('guarantee_description', 'Speed matters, but quality is non-negotiable. I combine the efficiency of modern AI-assisted workflows with the judgment and accountability that only a seasoned developer can provide.', 'guarantee', 'Description'),
('guarantee_highlight', 'All AI-generated code and suggestions are thoroughly reviewed and integrated by a human professional to ensure stability, compatibility, and real-world performance.', 'guarantee', 'Highlight Text'),

-- CTA Section
('cta_title', 'Ready to Fix It', 'cta', 'Section Title'),
('cta_title_highlight', 'Right?', 'cta', 'Title Highlight'),
('cta_description', 'Stop wasting time on unreliable fixes. Start with a clear scope, get vetted solutions, and deploy with confidence.', 'cta', 'Description'),
('cta_button', 'Get Started Today', 'cta', 'CTA Button Text'),

-- Contact Links
('contact_email', '#', 'contact', 'Email Link'),
('contact_whatsapp', '#', 'contact', 'WhatsApp Link'),
('contact_fiverr', '#', 'contact', 'Fiverr Link'),
('contact_intake_form', '#', 'contact', 'Intake Form URL');
