import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const CTASection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

  return (
    <section id="contact" className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Main CTA card */}
        <div className="text-center p-8 sm:p-12 rounded-3xl bg-gradient-card border border-border shadow-elevated">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            {content.cta_title || "Ready to Fix It"}{" "}
            <span className="text-gradient">
              {content.cta_title_highlight || "Right?"}
            </span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            {content.cta_description || "Stop wasting time on unreliable fixes. Start with a clear scope, get vetted solutions, and deploy with confidence."}
          </p>

          {/* Primary CTA */}
          <Button variant="hero" size="xl" className="mb-8 animate-pulse-glow" asChild>
            <a href={content.cta_button_link || "#contact"}>
              {content.cta_button || "Get Started Today"}
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>

          {/* Contact options */}
          <div className="flex flex-wrap justify-center gap-4 pt-6 border-t border-border">
            <a
              href={content.contact_email || "#"}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              <Mail className="w-4 h-4 text-primary" />
              <span>Email</span>
            </a>
            <a
              href={content.contact_whatsapp || "#"}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4 text-primary" />
              <span>WhatsApp</span>
            </a>
            <a
              href={content.contact_fiverr || "#"}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium"
            >
              <ExternalLink className="w-4 h-4 text-primary" />
              <span>Fiverr Gig</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
