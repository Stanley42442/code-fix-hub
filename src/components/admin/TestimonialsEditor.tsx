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
import { Plus, Trash2, Save, Loader2, Monitor, Zap, Shield, Globe, Code, Star, GripVertical, CheckCircle, Clock } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StarRating } from "@/components/ui/star-rating";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const iconOptions = [
  { value: "Monitor", label: "Monitor", icon: Monitor },
  { value: "Zap", label: "Zap", icon: Zap },
  { value: "Shield", label: "Shield", icon: Shield },
  { value: "Globe", label: "Globe", icon: Globe },
  { value: "Code", label: "Code", icon: Code },
  { value: "Star", label: "Star", icon: Star },
];

interface SortableTestimonialProps {
  testimonial: Testimonial;
  editingId: string | null;
  editedData: Partial<Testimonial>;
  onStartEdit: (testimonial: Testimonial) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onDelete: (id: string) => void;
  onEditChange: (data: Partial<Testimonial>) => void;
  onToggleStatus: (id: string, status: "pending" | "approved") => void;
  isUpdating: boolean;
  isDeleting: boolean;
}

const SortableTestimonial = ({
  testimonial,
  editingId,
  editedData,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onEditChange,
  onToggleStatus,
  isUpdating,
  isDeleting,
}: SortableTestimonialProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: testimonial.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isEditing = editingId === testimonial.id;

  return (
    <div ref={setNodeRef} style={style} className={`p-6 rounded-xl bg-card border ${testimonial.status === 'pending' ? 'border-yellow-500/50 bg-yellow-500/5' : 'border-border'}`}>
      {isEditing ? (
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <Input
                value={editedData.category || ""}
                onChange={(e) => onEditChange({ ...editedData, category: e.target.value })}
                className="bg-secondary"
              />
            </div>
            <div>
              <Label>Icon</Label>
              <Select
                value={editedData.icon || "Monitor"}
                onValueChange={(value) => onEditChange({ ...editedData, icon: value })}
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
            <Label>Rating</Label>
            <StarRating
              rating={editedData.rating || 5}
              onChange={(rating) => onEditChange({ ...editedData, rating })}
              size="lg"
            />
          </div>
          <div>
            <Label>Quote</Label>
            <Textarea
              value={editedData.quote || ""}
              onChange={(e) => onEditChange({ ...editedData, quote: e.target.value })}
              className="bg-secondary min-h-[100px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Author Name</Label>
              <Input
                value={editedData.author_name || ""}
                onChange={(e) => onEditChange({ ...editedData, author_name: e.target.value })}
                className="bg-secondary"
              />
            </div>
            <div>
              <Label>Author Title</Label>
              <Input
                value={editedData.author_title || ""}
                onChange={(e) => onEditChange({ ...editedData, author_title: e.target.value })}
                className="bg-secondary"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={onSaveEdit} disabled={isUpdating}>
              {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              Save
            </Button>
            <Button variant="outline" onClick={onCancelEdit}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <button
                {...attributes}
                {...listeners}
                className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
              >
                <GripVertical className="w-4 h-4 text-muted-foreground" />
              </button>
              {(() => {
                const IconComp = iconOptions.find((o) => o.value === testimonial.icon)?.icon || Monitor;
                return <IconComp className="w-5 h-5 text-primary" />;
              })()}
              <span className="font-semibold">{testimonial.category}</span>
              {testimonial.status === 'pending' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
                  <Clock className="w-3 h-3" />
                  Pending
                </span>
              )}
            </div>
            <div className="flex gap-2">
              {testimonial.status === 'pending' && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onToggleStatus(testimonial.id, 'approved')}
                  className="text-green-500 hover:text-green-400 hover:bg-green-500/10"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Approve
                </Button>
              )}
              {testimonial.status === 'approved' && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => onToggleStatus(testimonial.id, 'pending')}
                  className="text-yellow-500 hover:text-yellow-400"
                >
                  Unapprove
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => onStartEdit(testimonial)}>
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(testimonial.id)}
                disabled={isDeleting}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="mb-3">
            <StarRating rating={testimonial.rating} readonly size="sm" />
          </div>
          <p className="text-muted-foreground mb-3 italic">"{testimonial.quote}"</p>
          <p className="text-sm">
            <span className="font-medium">{testimonial.author_name}</span>
            <span className="text-muted-foreground"> — {testimonial.author_title}</span>
          </p>
        </div>
      )}
    </div>
  );
};

type FilterType = "all" | "pending" | "approved";

const TestimonialsEditor = () => {
  const { data: testimonials, isLoading } = useTestimonials();
  const createTestimonial = useCreateTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedData, setEditedData] = useState<Partial<Testimonial>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
  const [newTestimonial, setNewTestimonial] = useState<Omit<Testimonial, "id">>({
    category: "",
    quote: "",
    author_name: "",
    author_title: "",
    icon: "Monitor",
    display_order: 0,
    rating: 5,
    status: "approved",
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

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

  const handleToggleStatus = async (id: string, status: "pending" | "approved") => {
    try {
      await updateTestimonial.mutateAsync({ id, status });
      toast({ title: "Updated", description: `Testimonial ${status === 'approved' ? 'approved' : 'set to pending'}.` });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status.", variant: "destructive" });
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
        rating: 5,
        status: "approved",
      });
    } catch (error) {
      toast({ title: "Error", description: "Failed to create testimonial.", variant: "destructive" });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !testimonials) return;

    const oldIndex = testimonials.findIndex((t) => t.id === active.id);
    const newIndex = testimonials.findIndex((t) => t.id === over.id);
    
    const reordered = arrayMove(testimonials, oldIndex, newIndex);
    
    reordered.forEach((testimonial, index) => {
      if (testimonial.display_order !== index) {
        updateTestimonial.mutate({ id: testimonial.id, display_order: index });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const filteredTestimonials = testimonials?.filter((t) => {
    if (filter === "all") return true;
    return t.status === filter;
  });

  const pendingCount = testimonials?.filter((t) => t.status === "pending").length || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold">Testimonials ({testimonials?.length || 0})</h2>
          {pendingCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm">
              <Clock className="w-3 h-3" />
              {pendingCount} pending
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <Select value={filter} onValueChange={(v) => setFilter(v as FilterType)}>
            <SelectTrigger className="w-[140px] bg-secondary">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="cta" onClick={() => setIsCreating(true)} disabled={isCreating}>
            <Plus className="w-4 h-4 mr-2" />
            Add Testimonial
          </Button>
        </div>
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
              <Label>Rating</Label>
              <StarRating
                rating={newTestimonial.rating}
                onChange={(rating) => setNewTestimonial({ ...newTestimonial, rating })}
                size="lg"
              />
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

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filteredTestimonials?.map((t) => t.id) || []}
          strategy={verticalListSortingStrategy}
        >
          {filteredTestimonials?.map((testimonial) => (
            <SortableTestimonial
              key={testimonial.id}
              testimonial={testimonial}
              editingId={editingId}
              editedData={editedData}
              onStartEdit={handleStartEdit}
              onCancelEdit={handleCancelEdit}
              onSaveEdit={handleSaveEdit}
              onDelete={handleDelete}
              onEditChange={setEditedData}
              onToggleStatus={handleToggleStatus}
              isUpdating={updateTestimonial.isPending}
              isDeleting={deleteTestimonial.isPending}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default TestimonialsEditor;
