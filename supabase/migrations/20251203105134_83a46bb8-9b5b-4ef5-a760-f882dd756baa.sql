-- Create testimonials table
CREATE TABLE public.testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  quote TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_title TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'Monitor',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Anyone can read testimonials
CREATE POLICY "Anyone can read testimonials"
ON public.testimonials
FOR SELECT
USING (true);

-- Admins can insert testimonials
CREATE POLICY "Admins can insert testimonials"
ON public.testimonials
FOR INSERT
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- Admins can update testimonials
CREATE POLICY "Admins can update testimonials"
ON public.testimonials
FOR UPDATE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Admins can delete testimonials
CREATE POLICY "Admins can delete testimonials"
ON public.testimonials
FOR DELETE
USING (has_role(auth.uid(), 'admin'::app_role));

-- Add trigger for updated_at
CREATE TRIGGER update_testimonials_updated_at
BEFORE UPDATE ON public.testimonials
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add service features to site_content
INSERT INTO public.site_content (key, value, section, label) VALUES
('service_1_features', 'Fix mobile breakpoint failures|Resolve Flexbox/Grid quirks|Device-specific bug hunting|Cross-browser consistency', 'services', 'Service 1 Features'),
('service_2_features', 'Optimize Largest Contentful Paint|Reduce Cumulative Layout Shift|Minimize First Input Delay|Image & asset optimization', 'services', 'Service 2 Features'),
('service_3_features', 'Keyboard navigation fixes|ARIA attribute implementation|Color contrast remediation|Screen reader compatibility', 'services', 'Service 3 Features');

-- Insert default testimonials
INSERT INTO public.testimonials (category, quote, author_name, author_title, icon, display_order) VALUES
('Responsive Design', 'After weeks of struggling with layout issues across devices, they fixed everything in just 2 days. My site now works flawlessly on every screen size.', 'Sarah Chen', 'E-commerce Owner', 'Monitor', 1),
('Performance', 'Our Core Web Vitals went from red to green. Page load time dropped by 60% and our SEO rankings improved within weeks.', 'Marcus Johnson', 'Digital Marketing Director', 'Zap', 2),
('Accessibility', 'They made our site WCAG AA compliant without changing our design. Now we can serve all our customers, and it was more affordable than we expected.', 'Emily Rodriguez', 'Non-profit Director', 'Shield', 3);