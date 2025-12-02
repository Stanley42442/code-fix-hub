import { ClipboardList, Cpu, CheckCircle2 } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";

const ProcessSection = () => {
  const { data } = useSiteContent();
  const content = data?.map || {};

  const steps = [
    {
      number: "01",
      icon: ClipboardList,
      title: content.step_1_title || "Submit Details via Secure Form",
      subtitle: content.step_1_subtitle || "Define Scope",
      description: content.step_1_description || "You provide the issue details, affected URLs, and desired outcomes through a structured intake form. This ensures clarity and eliminates miscommunication from the start.",
    },
    {
      number: "02",
      icon: Cpu,
      title: content.step_2_title || "AI-Assisted Remediation & Vetting",
      subtitle: content.step_2_subtitle || "Execution",
      description: content.step_2_description || "I leverage advanced AI tools to rapidly identify root causes and generate solution candidates. Every line of code is then manually reviewed, tested, and validated by me—a human professional.",
    },
    {
      number: "03",
      icon: CheckCircle2,
      title: content.step_3_title || "Verified Deployment & Guarantee",
      subtitle: content.step_3_subtitle || "Delivery",
      description: content.step_3_description || "You receive clean, documented code with clear deployment instructions. I verify the fix in your environment and stand behind my work with a quality guarantee.",
    },
  ];

  return (
    <section id="process" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-4 block">
            The Professional Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            {content.process_title || "From Problem to"}{" "}
            <span className="text-gradient">
              {content.process_title_highlight || "Solution"}
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {content.process_subtitle || "A structured, transparent process that delivers reliable results every time."}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content card */}
                <div className={`flex-1 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="ml-16 md:ml-0 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-card">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-primary font-display font-bold text-sm">
                        {step.subtitle}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Timeline node */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center shadow-lg glow-primary">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1 md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
