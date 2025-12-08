import { Monitor, Gauge, Accessibility } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBeforeAfterExamples } from "@/hooks/useBeforeAfterExamples";
import { BeforeAfterGallery } from "@/components/BeforeAfterGallery";

const ServicesSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};
  
  const { data: service1Examples } = useBeforeAfterExamples("service_1");
  const { data: service2Examples } = useBeforeAfterExamples("service_2");
  const { data: service3Examples } = useBeforeAfterExamples("service_3");

  // Helper to parse pipe-separated features
  const parseFeatures = (featuresStr: string | undefined, defaults: string[]) => {
    if (!featuresStr) return defaults;
    return featuresStr.split("|").map((f) => f.trim()).filter(Boolean);
  };

  const services = [
    {
      icon: Monitor,
      title: content.service_1_title || "Responsive & Cross-Browser Remediation",
      description: content.service_1_description || "Your website breaks on mobile? Display issues on Safari or Firefox? I diagnose and fix layout bugs, rendering inconsistencies, and device-specific failures with precision.",
      features: parseFeatures(content.service_1_features, ["Layout bug fixes", "Browser compatibility", "Device-specific testing", "Real device verification"]),
      ctaText: content.service_1_cta_text || "Get Responsive Fix",
      ctaLink: content.service_1_cta_link || "#contact",
      examples: service1Examples || [],
    },
    {
      icon: Gauge,
      title: content.service_2_title || "Core Web Vitals Optimization",
      description: content.service_2_description || "Slow loading times hurt conversions and SEO rankings. I optimize your frontend code to improve LCP, FID, and CLS—delivering measurable performance gains.",
      features: parseFeatures(content.service_2_features, ["Largest Contentful Paint (LCP)", "First Input Delay (FID)", "Cumulative Layout Shift (CLS)", "SEO performance boost"]),
      ctaText: content.service_2_cta_text || "Optimize My Site",
      ctaLink: content.service_2_cta_link || "#contact",
      examples: service2Examples || [],
    },
    {
      icon: Accessibility,
      title: content.service_3_title || "WCAG AA Accessibility Fixes",
      description: content.service_3_description || "Accessibility isn't optional—it's a legal and ethical requirement. I remediate your code to meet WCAG 2.1 Level AA standards for full compliance.",
      features: parseFeatures(content.service_3_features, ["Keyboard navigation", "ARIA attributes", "Color contrast fixes", "Screen reader compatibility"]),
      ctaText: content.service_3_cta_text || "Fix Accessibility",
      ctaLink: content.service_3_cta_link || "#contact",
      examples: service3Examples || [],
    },
  ];

  return (
    <section id="services" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Core Specializations
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            {content.services_title || "Expert Solutions for Your"}{" "}
            <span className="text-gradient">
              {content.services_title_highlight || "Code Problems"}
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.services_subtitle || "Every fix is tested across real devices and browsers to ensure flawless performance."}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-4 sm:p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-elevated overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features list */}
              <ul className="space-y-2 mb-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Before/After Visual Proof Gallery */}
              {service.examples.length > 0 && (
                <div className="mb-4">
                  {service.examples[0]?.description && (
                    <p className="text-xs text-muted-foreground mb-2">
                      {service.examples[0].description}
                    </p>
                  )}
                  {service.examples[0]?.best_for && (
                    <p className="text-xs mb-3">
                      <span className="text-primary font-medium">Best for:</span>{" "}
                      <span className="text-muted-foreground">{service.examples[0].best_for}</span>
                    </p>
                  )}
                </div>
              )}
              <BeforeAfterGallery examples={service.examples} />

              {/* Individual CTA Button */}
              <Button variant="outline" size="sm" className="w-full" asChild>
                <a href={service.ctaLink}>{service.ctaText}</a>
              </Button>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="cta" size="lg" asChild>
            <a href={content.services_cta_link || "#contact"}>
              {content.services_cta_text || "Start Your Fix Now"}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
