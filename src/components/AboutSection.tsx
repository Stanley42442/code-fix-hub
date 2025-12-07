import { User, Wrench, CheckCircle } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const AboutSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

  return (
    <section id="about" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            Who I Am
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            {content.about_title || "About"}{" "}
            <span className="text-gradient">
              {content.about_title_highlight || "Me"}
            </span>
          </h2>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left column - main description */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {content.about_description ||
                "I'm a frontend developer specializing in code remediation. While others build from scratch, I fix what's broken. My expertise lies in diagnosing and resolving the complex bugs that frustrate developers and hurt businesses."}
            </p>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <User className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                Every fix is <span className="text-foreground font-medium">AI-assisted, Human-Vetted</span> — combining modern tools with professional expertise.
              </p>
            </div>
          </div>

          {/* Right column - expertise cards */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-2">
                    {content.about_expertise_title || "My Expertise"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {content.about_expertise_description ||
                      "With years of experience debugging cross-browser issues, optimizing performance bottlenecks, and implementing accessibility standards, I bring a methodical approach to every fix."}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-2">
                    {content.about_approach_title || "My Approach"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {content.about_approach_description ||
                      "Every fix goes through rigorous testing across real devices and browsers. I combine AI-assisted diagnostics with hands-on verification to ensure your code works flawlessly."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
