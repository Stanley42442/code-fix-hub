-- Add status column for approval workflow
ALTER TABLE public.testimonials 
ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending';

-- Update existing testimonials to be approved
UPDATE public.testimonials SET status = 'approved' WHERE status = 'pending';

-- Drop and recreate the SELECT policy to only show approved testimonials publicly
DROP POLICY IF EXISTS "Anyone can read testimonials" ON public.testimonials;

CREATE POLICY "Anyone can read approved testimonials" 
ON public.testimonials 
FOR SELECT 
USING (status = 'approved' OR has_role(auth.uid(), 'admin'::app_role));