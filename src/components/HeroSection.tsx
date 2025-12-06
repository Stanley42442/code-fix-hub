import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const HeroSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden bg-gradient-hero">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-float animation-delay-300" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-secondary border border-border animate-fade-in-up">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">
            {content.hero_badge || "Professional Code Remediation"}
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight animate-fade-in-up animation-delay-100">
          {content.hero_title_1 || "Stop Guessing."}{" "}
          <span className="text-gradient">
            {content.hero_title_2 || "Start Fixing."}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
          {content.hero_description ||
            "Professional code remediation for business owners who need reliable, tested solutions—not guesswork. Get your website working flawlessly across every device and browser."}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-300">
          <Button variant="hero" size="xl" className="w-full sm:w-auto" asChild>
            <a href={content.hero_cta_primary_link || "#contact"}>
              {content.hero_cta_primary || "Start Your Fix Now"}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
          <Button variant="outlineGlow" size="xl" className="w-full sm:w-auto" asChild>
            <a href={content.hero_cta_secondary_link || "#services"}>
              {content.hero_cta_secondary || "View Services"}
            </a>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground animate-fade-in-up animation-delay-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>{content.hero_trust_1 || "AI-Assisted, Human-Vetted"}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>{content.hero_trust_2 || "Quality Guaranteed"}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>{content.hero_trust_3 || "Fast Turnaround"}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
