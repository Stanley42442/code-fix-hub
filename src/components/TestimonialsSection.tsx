import { Quote, Zap, Monitor, Shield, Globe, Code, Star } from "lucide-react";
import { useTestimonials } from "@/hooks/useTestimonials";
import { Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { StarRating } from "@/components/ui/star-rating";
import { TestimonialForm } from "./TestimonialForm";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Zap,
  Shield,
  Globe,
  Code,
  Star,
};

const TestimonialsSection = () => {
  const { data: testimonials, isLoading } = useTestimonials();

  if (isLoading) {
    return (
      <section id="testimonials" className="py-24 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Testimonials & Proof
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Results That{" "}
            <span className="text-gradient">Speak</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Don't just take my word for it—here's what clients say about working with me.
          </p>
          <TestimonialForm />
        </div>

        {/* Scrollable testimonials area */}
        {testimonials && testimonials.length > 0 ? (
          <ScrollArea className="h-[500px] pr-4">
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => {
                const IconComponent = iconMap[testimonial.icon] || Monitor;
                return (
                  <div
                    key={testimonial.id}
                    className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-card group"
                  >
                    {/* Quote icon */}
                    <div className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors">
                      <Quote className="w-12 h-12" />
                    </div>

                    {/* Rating */}
                    <div className="mb-4">
                      <StarRating rating={testimonial.rating} readonly size="sm" />
                    </div>

                    {/* Category badge */}
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        {testimonial.category}
                      </span>
                    </div>

                    {/* Quote text */}
                    <blockquote className="text-foreground leading-relaxed mb-6 relative z-10">
                      "{testimonial.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold text-sm">
                          {testimonial.author_name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm font-medium block">
                          {testimonial.author_name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {testimonial.author_title}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        ) : (
          <div className="text-center text-muted-foreground py-12">
            <p>No testimonials yet. Be the first to leave a review!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
