import { Shield, Zap, Eye } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const GuaranteeSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

  return (
    <section id="guarantee" className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Main guarantee card */}
        <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-card border border-border overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
                {content.guarantee_title || "Trust &"}{" "}
                <span className="text-gradient">
                  {content.guarantee_title_highlight || "Guarantee"}
                </span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {content.guarantee_description?.split("quality is non-negotiable")[0] || "Speed matters, but "}
                <strong className="text-foreground">quality is non-negotiable</strong>
                {content.guarantee_description?.split("quality is non-negotiable")[1] || ". I combine the efficiency of modern AI-assisted workflows with the judgment and accountability that only a seasoned developer can provide."}
              </p>
            </div>

            {/* Highlight box */}
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 mb-10">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <p className="text-sm sm:text-base text-foreground leading-relaxed">
                  <strong>
                    {content.guarantee_highlight || "All AI-generated code and suggestions are thoroughly reviewed and integrated by a human professional to ensure stability, compatibility, and real-world performance."}
                  </strong>
                </p>
              </div>
            </div>

            {/* Promise points */}
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Human-Vetted</h4>
                <p className="text-sm text-muted-foreground">
                  Every line of code is manually reviewed and tested
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Battle-Tested</h4>
                <p className="text-sm text-muted-foreground">
                  No experimental code—only proven solutions
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-2">Documented</h4>
                <p className="text-sm text-muted-foreground">
                  Clean code with clear deployment instructions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
