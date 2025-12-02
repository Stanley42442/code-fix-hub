import { Quote, Zap, TrendingUp, CheckCircle } from "lucide-react";

const testimonials = [
  {
    icon: Zap,
    category: "Speed & Problem-Solving",
    quote: "Needed a critical mobile layout bug fixed before a product launch. The issue was diagnosed and resolved in under 24 hours—no back-and-forth, just results.",
    author: "E-commerce Business Owner",
  },
  {
    icon: TrendingUp,
    category: "Data & Performance Results",
    quote: "After frontend optimization, our PageSpeed score jumped from 62 to 91, and our bounce rate dropped by 18%. The difference was immediate and measurable.",
    author: "SaaS Startup Founder",
  },
  {
    icon: CheckCircle,
    category: "Trust & Professional Vetting",
    quote: "I've worked with developers who just throw code at problems. This was different—every fix was clean, well-commented, and clearly vetted by someone who knows what they're doing.",
    author: "Agency Creative Director",
  },
];

const TestimonialsSection = () => {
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
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it—here's what clients say about working with me.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.category}
              className="relative p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-card group"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote className="w-12 h-12" />
              </div>

              {/* Category badge */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <testimonial.icon className="w-4 h-4 text-primary" />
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
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {testimonial.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
