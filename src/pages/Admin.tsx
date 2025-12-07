import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { useSiteContent, useUpdateSiteContent, SiteContent } from "@/hooks/useSiteContent";
import { toast } from "@/hooks/use-toast";
import { Code2, LogOut, Save, ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import TestimonialsEditor from "@/components/admin/TestimonialsEditor";
import { BeforeAfterEditor } from "@/components/admin/BeforeAfterEditor";

// Define field order for each section
const sectionFieldOrder: Record<string, string[]> = {
  hero: [
    "hero_badge",
    "hero_title_1",
    "hero_title_2",
    "hero_description",
    "hero_cta_primary",
    "hero_cta_primary_link",
    "hero_cta_secondary",
    "hero_cta_secondary_link",
    "hero_trust_1",
    "hero_trust_2",
    "hero_trust_3",
  ],
  about: [
    "about_title",
    "about_title_highlight",
    "about_description",
    "about_expertise_title",
    "about_expertise_description",
    "about_approach_title",
    "about_approach_description",
  ],
  services: [
    "services_title",
    "services_title_highlight",
    "services_subtitle",
    "service_1_title",
    "service_1_description",
    "service_1_features",
    "service_1_cta_text",
    "service_1_cta_link",
    "service_2_title",
    "service_2_description",
    "service_2_features",
    "service_2_cta_text",
    "service_2_cta_link",
    "service_3_title",
    "service_3_description",
    "service_3_features",
    "service_3_cta_text",
    "service_3_cta_link",
    "services_cta_text",
    "services_cta_link",
  ],
  process: [
    "process_title",
    "process_title_highlight",
    "process_subtitle",
    "step_1_title",
    "step_1_subtitle",
    "step_1_description",
    "step_2_title",
    "step_2_subtitle",
    "step_2_description",
    "step_3_title",
    "step_3_subtitle",
    "step_3_description",
  ],
  guarantee: [
    "guarantee_title",
    "guarantee_title_highlight",
    "guarantee_description",
    "guarantee_highlight",
  ],
  cta: [
    "cta_title",
    "cta_title_highlight",
    "cta_description",
    "cta_button",
    "cta_button_link",
  ],
  contact: [
    "contact_email",
    "contact_whatsapp",
    "contact_fiverr",
    "contact_intake_form",
  ],
};

const Admin = () => {
  const { user, loading: authLoading, isAdmin, signOut } = useAuth();
  const { data: contentData, isLoading: contentLoading } = useSiteContent();
  const updateContent = useUpdateSiteContent();
  const navigate = useNavigate();
  const [editedContent, setEditedContent] = useState<Record<string, string>>({});
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (contentData?.map) {
      setEditedContent(contentData.map);
    }
  }, [contentData]);

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const handleSave = async (key: string) => {
    try {
      await updateContent.mutateAsync({ key, value: editedContent[key] });
      toast({
        title: "Saved",
        description: "Content updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update content. Make sure you have admin permissions.",
        variant: "destructive",
      });
    }
  };

  const handleSaveAll = async () => {
    const changedItems = contentData?.items?.filter(
      (item) => editedContent[item.key] !== item.value
    );

    if (!changedItems || changedItems.length === 0) {
      toast({
        title: "No Changes",
        description: "No content has been modified.",
      });
      return;
    }

    try {
      for (const item of changedItems) {
        await updateContent.mutateAsync({ key: item.key, value: editedContent[item.key] });
      }
      toast({
        title: "All Changes Saved",
        description: `${changedItems.length} item(s) updated successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save some changes. Make sure you have admin permissions.",
        variant: "destructive",
      });
    }
  };

  const sections = [
    { id: "hero", label: "Hero Section" },
    { id: "about", label: "About Section" },
    { id: "services", label: "Services" },
    { id: "before-after", label: "Before/After Examples" },
    { id: "process", label: "Process" },
    { id: "guarantee", label: "Guarantee" },
    { id: "cta", label: "CTA Section" },
    { id: "contact", label: "Contact Links" },
    { id: "testimonials", label: "Testimonials" },
  ];

  // Get ordered content for the active section
  const getOrderedContent = () => {
    if (!contentData?.items) return [];
    
    const sectionItems = contentData.items.filter((item) => item.section === activeSection);
    const fieldOrder = sectionFieldOrder[activeSection];
    
    if (!fieldOrder) return sectionItems;
    
    return fieldOrder
      .map((key) => sectionItems.find((item) => item.key === key))
      .filter((item): item is SiteContent => item !== undefined);
  };

  const orderedContent = getOrderedContent();

  // Check if field is a features field (pipe-separated list)
  const isFeaturesField = (key: string) => key.includes("_features");

  if (authLoading || contentLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin && user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="max-w-md text-center p-8 rounded-2xl bg-card border border-border">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-display font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-6">
            You don't have admin permissions. Contact the site administrator to get access.
          </p>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-lg">Admin Panel</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              View Site
            </a>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="sticky top-24 space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content Editor */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-display font-bold">
                Edit {sections.find((s) => s.id === activeSection)?.label}
              </h1>
              {activeSection !== "testimonials" && activeSection !== "before-after" && (
                <Button variant="cta" onClick={handleSaveAll}>
                  <Save className="w-4 h-4 mr-2" />
                  Save All Changes
                </Button>
              )}
            </div>

            {activeSection === "testimonials" ? (
              <TestimonialsEditor />
            ) : activeSection === "before-after" ? (
              <BeforeAfterEditor />
            ) : (
              <div className="space-y-6">
                {orderedContent.map((item) => (
                  <div
                    key={item.key}
                    className="p-6 rounded-xl bg-card border border-border"
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <Label className="text-sm font-semibold">
                          {item.label || item.key}
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1">
                          Key: {item.key}
                        </p>
                        {isFeaturesField(item.key) && (
                          <p className="text-xs text-primary mt-1">
                            Separate features with | (pipe character)
                          </p>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSave(item.key)}
                        disabled={
                          updateContent.isPending ||
                          editedContent[item.key] === item.value
                        }
                      >
                        <Save className="w-3 h-3 mr-1" />
                        Save
                      </Button>
                    </div>
                    {item.value.length > 100 || isFeaturesField(item.key) ? (
                      <Textarea
                        value={editedContent[item.key] || ""}
                        onChange={(e) =>
                          setEditedContent({
                            ...editedContent,
                            [item.key]: e.target.value,
                          })
                        }
                        className="bg-secondary border-border min-h-[120px]"
                      />
                    ) : (
                      <Input
                        value={editedContent[item.key] || ""}
                        onChange={(e) =>
                          setEditedContent({
                            ...editedContent,
                            [item.key]: e.target.value,
                          })
                        }
                        className="bg-secondary border-border"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Admin;
