-- Add description and best_for fields to before_after_examples
ALTER TABLE public.before_after_examples 
ADD COLUMN description text,
ADD COLUMN best_for text;

-- Insert About section content
INSERT INTO public.site_content (key, value, section, label) VALUES
('about_title', 'About', 'about', 'Section Title'),
('about_title_highlight', 'Me', 'about', 'Title Highlight'),
('about_description', 'I''m a frontend developer specializing in code remediation. While others build from scratch, I fix what''s broken. My expertise lies in diagnosing and resolving the complex bugs that frustrate developers and hurt businesses.', 'about', 'Main Description'),
('about_expertise_title', 'My Expertise', 'about', 'Expertise Title'),
('about_expertise_description', 'With years of experience debugging cross-browser issues, optimizing performance bottlenecks, and implementing accessibility standards, I bring a methodical approach to every fix. I don''t just patch problems—I understand root causes and implement lasting solutions.', 'about', 'Expertise Description'),
('about_approach_title', 'My Approach', 'about', 'Approach Title'),
('about_approach_description', 'Every fix goes through rigorous testing across real devices and browsers. I combine AI-assisted diagnostics with hands-on verification to ensure your code works flawlessly for all users.', 'about', 'Approach Description');

-- Update before_after_examples with sample descriptions and best_for
UPDATE public.before_after_examples SET 
description = 'Cross-browser layout fix showing consistent rendering',
best_for = 'Teams with multi-browser support requirements'
WHERE service_key = 'service_1';

UPDATE public.before_after_examples SET 
description = 'Performance optimization improving Core Web Vitals',
best_for = 'Sites struggling with slow load times and SEO'
WHERE service_key = 'service_2';

UPDATE public.before_after_examples SET 
description = 'WCAG compliance fix for screen reader support',
best_for = 'Organizations requiring accessibility compliance'
WHERE service_key = 'service_3';