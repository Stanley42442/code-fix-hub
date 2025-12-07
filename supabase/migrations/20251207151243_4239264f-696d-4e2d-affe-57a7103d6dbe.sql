-- Create before_after_examples table
CREATE TABLE public.before_after_examples (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  service_key TEXT NOT NULL, -- service_1, service_2, service_3
  before_label TEXT NOT NULL DEFAULT 'Before',
  after_label TEXT NOT NULL DEFAULT 'After',
  before_metric TEXT,
  after_metric TEXT,
  before_image TEXT,
  after_image TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.before_after_examples ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Anyone can view before_after_examples"
ON public.before_after_examples
FOR SELECT
USING (true);

-- Admin write access
CREATE POLICY "Admins can insert before_after_examples"
ON public.before_after_examples
FOR INSERT
WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update before_after_examples"
ON public.before_after_examples
FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete before_after_examples"
ON public.before_after_examples
FOR DELETE
USING (public.has_role(auth.uid(), 'admin'));

-- Add trigger for updated_at
CREATE TRIGGER update_before_after_examples_updated_at
BEFORE UPDATE ON public.before_after_examples
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert placeholder examples
INSERT INTO public.before_after_examples (service_key, before_label, after_label, before_metric, after_metric, before_image, after_image, display_order) VALUES
('service_1', 'Before', 'After', 'Broken on 3 browsers', 'Works on all devices', '/placeholder.svg', '/placeholder.svg', 0),
('service_1', 'Before', 'After', 'Layout shifts on mobile', 'Pixel-perfect responsive', '/placeholder.svg', '/placeholder.svg', 1),
('service_1', 'Before', 'After', 'Safari rendering bug', 'Cross-browser consistent', '/placeholder.svg', '/placeholder.svg', 2),
('service_2', 'Before', 'After', 'Score: 34', 'Score: 96', '/placeholder.svg', '/placeholder.svg', 0),
('service_2', 'Before', 'After', 'LCP: 4.2s', 'LCP: 1.1s', '/placeholder.svg', '/placeholder.svg', 1),
('service_2', 'Before', 'After', 'CLS: 0.45', 'CLS: 0.02', '/placeholder.svg', '/placeholder.svg', 2),
('service_3', 'Before', 'After', '12 violations', 'WCAG AA Pass', '/placeholder.svg', '/placeholder.svg', 0),
('service_3', 'Before', 'After', 'No keyboard nav', 'Full keyboard support', '/placeholder.svg', '/placeholder.svg', 1),
('service_3', 'Before', 'After', 'Missing alt text', 'Accessible images', '/placeholder.svg', '/placeholder.svg', 2);