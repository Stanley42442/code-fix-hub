import { Monitor, Gauge, Accessibility, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/hooks/useSiteContent";

const ServicesSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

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
      beforeAfter: {
        beforeLabel: "Before",
        afterLabel: "After",
        beforeMetric: "Broken on 3 browsers",
        afterMetric: "Works on all devices",
        metricType: "compatibility",
      },
    },
    {
      icon: Gauge,
      title: content.service_2_title || "Core Web Vitals Optimization",
      description: content.service_2_description || "Slow loading times hurt conversions and SEO rankings. I optimize your frontend code to improve LCP, FID, and CLS—delivering measurable performance gains.",
      features: parseFeatures(content.service_2_features, ["Largest Contentful Paint (LCP)", "First Input Delay (FID)", "Cumulative Layout Shift (CLS)", "SEO performance boost"]),
      ctaText: content.service_2_cta_text || "Optimize My Site",
      ctaLink: content.service_2_cta_link || "#contact",
      beforeAfter: {
        beforeLabel: "Before",
        afterLabel: "After",
        beforeMetric: "Score: 34",
        afterMetric: "Score: 96",
        metricType: "performance",
      },
    },
    {
      icon: Accessibility,
      title: content.service_3_title || "WCAG AA Accessibility Fixes",
      description: content.service_3_description || "Accessibility isn't optional—it's a legal and ethical requirement. I remediate your code to meet WCAG 2.1 Level AA standards for full compliance.",
      features: parseFeatures(content.service_3_features, ["Keyboard navigation", "ARIA attributes", "Color contrast fixes", "Screen reader compatibility"]),
      ctaText: content.service_3_cta_text || "Fix Accessibility",
      ctaLink: content.service_3_cta_link || "#contact",
      beforeAfter: {
        beforeLabel: "Before",
        afterLabel: "After",
        beforeMetric: "12 violations",
        afterMetric: "WCAG AA Pass",
        metricType: "accessibility",
      },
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
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-elevated"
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

              {/* Before/After Visual Proof */}
              <div className="mb-6 p-3 rounded-xl bg-background/50 border border-border/50">
                <div className="flex items-center justify-between gap-2">
                  {/* Before */}
                  <div className="flex-1 text-center">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">
                      {service.beforeAfter.beforeLabel}
                    </span>
                    <div className="py-2 px-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <span className="text-xs font-semibold text-destructive">
                        {service.beforeAfter.beforeMetric}
                      </span>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                  
                  {/* After */}
                  <div className="flex-1 text-center">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">
                      {service.beforeAfter.afterLabel}
                    </span>
                    <div className="py-2 px-3 rounded-lg bg-primary/10 border border-primary/20">
                      <span className="text-xs font-semibold text-primary">
                        {service.beforeAfter.afterMetric}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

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
