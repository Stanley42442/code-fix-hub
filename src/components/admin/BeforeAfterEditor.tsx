import { useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useBeforeAfterExamples,
  useUpdateBeforeAfterExample,
  useCreateBeforeAfterExample,
  useDeleteBeforeAfterExample,
  BeforeAfterExample,
} from "@/hooks/useBeforeAfterExamples";
import { ImageUpload } from "./ImageUpload";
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

const services = [
  { key: "service_1", label: "Responsive & Cross-Browser" },
  { key: "service_2", label: "Performance Optimization" },
  { key: "service_3", label: "Accessibility Fixes" },
];

interface SortableExampleCardProps {
  example: BeforeAfterExample;
  index: number;
  onUpdate: (example: BeforeAfterExample, field: keyof BeforeAfterExample, value: string | null) => void;
  onDelete: (id: string) => void;
}

const SortableExampleCard = ({ example, index, onUpdate, onDelete }: SortableExampleCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: example.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Card ref={setNodeRef} style={style} className="relative">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              {...attributes}
              {...listeners}
              className="cursor-grab active:cursor-grabbing p-1 hover:bg-muted rounded"
            >
              <GripVertical className="w-4 h-4 text-muted-foreground" />
            </button>
            <CardTitle className="text-sm">Example {index + 1}</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive"
            onClick={() => onDelete(example.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Description and Best For */}
        <div className="space-y-2">
          <Label className="text-xs">Description</Label>
          <Input
            value={example.description || ""}
            onChange={(e) => onUpdate(example, "description", e.target.value)}
            placeholder="Brief description of this example"
            className="text-sm"
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs">Best For</Label>
          <Input
            value={example.best_for || ""}
            onChange={(e) => onUpdate(example, "best_for", e.target.value)}
            placeholder="Who is this service best for?"
            className="text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-xs text-destructive">Before</Label>
            <Input
              value={example.before_label}
              onChange={(e) => onUpdate(example, "before_label", e.target.value)}
              placeholder="Label"
              className="text-sm"
            />
            <Input
              value={example.before_metric || ""}
              onChange={(e) => onUpdate(example, "before_metric", e.target.value)}
              placeholder="Metric (e.g., Score: 34)"
              className="text-sm"
            />
            <ImageUpload
              currentImage={example.before_image}
              onImageChange={(url) => onUpdate(example, "before_image", url)}
              label="Before Image"
              folder={`before/${example.id}`}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-primary">After</Label>
            <Input
              value={example.after_label}
              onChange={(e) => onUpdate(example, "after_label", e.target.value)}
              placeholder="Label"
              className="text-sm"
            />
            <Input
              value={example.after_metric || ""}
              onChange={(e) => onUpdate(example, "after_metric", e.target.value)}
              placeholder="Metric (e.g., Score: 96)"
              className="text-sm"
            />
            <ImageUpload
              currentImage={example.after_image}
              onImageChange={(url) => onUpdate(example, "after_image", url)}
              label="After Image"
              folder={`after/${example.id}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const BeforeAfterEditor = () => {
  const [activeService, setActiveService] = useState("service_1");
  const { data: examples, isLoading } = useBeforeAfterExamples(activeService);
  const updateMutation = useUpdateBeforeAfterExample();
  const createMutation = useCreateBeforeAfterExample();
  const deleteMutation = useDeleteBeforeAfterExample();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleUpdate = (example: BeforeAfterExample, field: keyof BeforeAfterExample, value: string | null) => {
    updateMutation.mutate({ id: example.id, [field]: value });
  };

  const handleAdd = () => {
    const maxOrder = examples?.reduce((max, e) => Math.max(max, e.display_order), -1) ?? -1;
    createMutation.mutate({
      service_key: activeService,
      before_label: "Before",
      after_label: "After",
      before_metric: "Issue",
      after_metric: "Fixed",
      before_image: null,
      after_image: null,
      display_order: maxOrder + 1,
      description: null,
      best_for: null,
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this example?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id || !examples) return;

    const oldIndex = examples.findIndex((e) => e.id === active.id);
    const newIndex = examples.findIndex((e) => e.id === over.id);
    
    const reordered = arrayMove(examples, oldIndex, newIndex);
    
    // Update display_order for all affected items
    reordered.forEach((example, index) => {
      if (example.display_order !== index) {
        updateMutation.mutate({ id: example.id, display_order: index });
      }
    });
  };

  if (isLoading) {
    return <div className="text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <Tabs value={activeService} onValueChange={setActiveService}>
        <TabsList className="grid w-full grid-cols-3">
          {services.map((service) => (
            <TabsTrigger key={service.key} value={service.key} className="text-xs">
              {service.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {services.map((service) => (
          <TabsContent key={service.key} value={service.key} className="space-y-4 mt-4">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={examples?.map((e) => e.id) || []}
                strategy={verticalListSortingStrategy}
              >
                {examples?.map((example, index) => (
                  <SortableExampleCard
                    key={example.id}
                    example={example}
                    index={index}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </SortableContext>
            </DndContext>

            <Button onClick={handleAdd} variant="outline" className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Example
            </Button>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};
