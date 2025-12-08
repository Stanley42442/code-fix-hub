-- Create storage bucket for before/after images
INSERT INTO storage.buckets (id, name, public)
VALUES ('before-after-images', 'before-after-images', true);

-- Storage policies for before-after-images bucket
CREATE POLICY "Anyone can view before-after-images"
ON storage.objects FOR SELECT
USING (bucket_id = 'before-after-images');

CREATE POLICY "Admins can upload before-after-images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'before-after-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update before-after-images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'before-after-images' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete before-after-images"
ON storage.objects FOR DELETE
USING (bucket_id = 'before-after-images' AND public.has_role(auth.uid(), 'admin'));

-- Add rating column to testimonials (1-5 stars)
ALTER TABLE public.testimonials
ADD COLUMN rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5);

-- Update RLS policies for testimonials to allow public inserts
DROP POLICY IF EXISTS "Admins can insert testimonials" ON public.testimonials;

CREATE POLICY "Anyone can insert testimonials"
ON public.testimonials FOR INSERT
WITH CHECK (true);