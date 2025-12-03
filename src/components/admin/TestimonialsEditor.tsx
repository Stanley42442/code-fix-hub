import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  useTestimonials,
  useCreateTestimonial,
  useUpdateTestimonial,
  useDeleteTestimonial,
  Testimonial,
} from "@/hooks/useTestimonials";
import { toast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, Loader2, Monitor, Zap, Shield, Globe, Code, Star } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const iconOptions = [
  { value: "Monitor", label: "Monitor", icon: Monitor },
  { value: "Zap", label: "Zap", icon: Zap },
  { value: "Shield", label: "Shield", icon: Shield },
  { value: "Globe", label: "Globe", icon: Globe },
  { value: "Code", label: "Code", icon: Code },
  { value: "Star", label: "Star", icon: Star },
];

const TestimonialsEditor = () => {
  const { data: testimonials, isLoading } = useTestimonials();
  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<Partial<Testimonial>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [newTestimonial, setNewTestimonial] = useState<Omit<Testimonial, "id">>({
    category: "",
    quote: "",
    author_name: "",
    author_title: "",
    icon: "Monitor",
    display_order: 0,
  });

  const handleStartEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setEditedData(testimonial);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedData({});
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    try {
      await updateTestimonial.mutateAsync({ id: editingId, ...editedData });
      toast({ title: "Saved", description: "Testimonial updated successfully." });
      setEditingId(null);
      setEditedData({});
    } catch (error) {
      toast({ title: "Error", description: "Failed to update testimonial.", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTestimonial.mutateAsync(id);
      toast({ title: "Deleted", description: "Testimonial removed successfully." });
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete testimonial.", variant: "destructive" });
    }
  };

  const handleCreate = async () => {
    try {
      const maxOrder = testimonials?.reduce((max, t) => Math.max(max, t.display_order), 0) || 0;
      await createTestimonial.mutateAsync({ ...newTestimonial, display_order: maxOrder + 1 });
      toast({ title: "Created", description: "Testimonial added successfully." });
      setIsCreating(false);
      setNewTestimonial({
        category: "",
        quote: "",
        author_name: "",
        author_title: "",
        icon: "Monitor",
        display_order: 0,
      });
    } catch (error) {
      toast({ title: "Error", description: "Failed to create testimonial.", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Testimonials ({testimonials?.length || 0})</h2>
        <Button variant="cta" onClick={() => setIsCreating(true)} disabled={isCreating}>
          <Plus className="w-4 h-4 mr-2" />
          Add Testimonial
        </Button>
      </div>

      {isCreating && (
        <div className="p-6 rounded-xl bg-card border border-primary/50">
          <h3 className="font-semibold mb-4">New Testimonial</h3>
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Category</Label>
                <Input
                  value={newTestimonial.category}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, category: e.target.value })}
                  placeholder="e.g., Responsive Design"
                  className="bg-secondary"
                />
              </div>
              <div>
                <Label>Icon</Label>
                <Select
                  value={newTestimonial.icon}
                  onValueChange={(value) => setNewTestimonial({ ...newTestimonial, icon: value })}
                >
                  <SelectTrigger className="bg-secondary">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        <div className="flex items-center gap-2">
                          <opt.icon className="w-4 h-4" />
                          {opt.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Quote</Label>
              <Textarea
                value={newTestimonial.quote}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                placeholder="The testimonial text..."
                className="bg-secondary min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Author Name</Label>
                <Input
                  value={newTestimonial.author_name}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, author_name: e.target.value })}
                  placeholder="John Doe"
                  className="bg-secondary"
                />
              </div>
              <div>
                <Label>Author Title</Label>
                <Input
                  value={newTestimonial.author_title}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, author_title: e.target.value })}
                  placeholder="CEO, Company"
                  className="bg-secondary"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleCreate} disabled={createTestimonial.isPending}>
                {createTestimonial.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Create
              </Button>
              <Button variant="outline" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {testimonials?.map((testimonial) => (
        <div key={testimonial.id} className="p-6 rounded-xl bg-card border border-border">
          {editingId === testimonial.id ? (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Input
                    value={editedData.category || ""}
                    onChange={(e) => setEditedData({ ...editedData, category: e.target.value })}
                    className="bg-secondary"
                  />
                </div>
                <div>
                  <Label>Icon</Label>
                  <Select
                    value={editedData.icon || "Monitor"}
                    onValueChange={(value) => setEditedData({ ...editedData, icon: value })}
                  >
                    <SelectTrigger className="bg-secondary">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          <div className="flex items-center gap-2">
                            <opt.icon className="w-4 h-4" />
                            {opt.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Quote</Label>
                <Textarea
                  value={editedData.quote || ""}
                  onChange={(e) => setEditedData({ ...editedData, quote: e.target.value })}
                  className="bg-secondary min-h-[100px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Author Name</Label>
                  <Input
                    value={editedData.author_name || ""}
                    onChange={(e) => setEditedData({ ...editedData, author_name: e.target.value })}
                    className="bg-secondary"
                  />
                </div>
                <div>
                  <Label>Author Title</Label>
                  <Input
                    value={editedData.author_title || ""}
                    onChange={(e) => setEditedData({ ...editedData, author_title: e.target.value })}
                    className="bg-secondary"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSaveEdit} disabled={updateTestimonial.isPending}>
                  {updateTestimonial.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                  Save
                </Button>
                <Button variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {(() => {
                    const IconComp = iconOptions.find((o) => o.value === testimonial.icon)?.icon || Monitor;
                    return <IconComp className="w-5 h-5 text-primary" />;
                  })()}
                  <span className="font-semibold">{testimonial.category}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleStartEdit(testimonial)}>
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(testimonial.id)}
                    disabled={deleteTestimonial.isPending}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-muted-foreground mb-3 italic">"{testimonial.quote}"</p>
              <p className="text-sm">
                <span className="font-medium">{testimonial.author_name}</span>
                <span className="text-muted-foreground"> — {testimonial.author_title}</span>
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TestimonialsEditor;
