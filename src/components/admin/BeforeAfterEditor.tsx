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

const services = [
  { key: "service_1", label: "Responsive & Cross-Browser" },
  { key: "service_2", label: "Performance Optimization" },
  { key: "service_3", label: "Accessibility Fixes" },
];

export const BeforeAfterEditor = () => {
  const [activeService, setActiveService] = useState("service_1");
  const { data: examples, isLoading } = useBeforeAfterExamples(activeService);
  const updateMutation = useUpdateBeforeAfterExample();
  const createMutation = useCreateBeforeAfterExample();
  const deleteMutation = useDeleteBeforeAfterExample();

  const handleUpdate = (example: BeforeAfterExample, field: keyof BeforeAfterExample, value: string) => {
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
      before_image: "/placeholder.svg",
      after_image: "/placeholder.svg",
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
            {examples?.map((example, index) => (
              <Card key={example.id} className="relative">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GripVertical className="w-4 h-4 text-muted-foreground" />
                      <CardTitle className="text-sm">Example {index + 1}</CardTitle>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => handleDelete(example.id)}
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
                      onChange={(e) => handleUpdate(example, "description", e.target.value)}
                      placeholder="Brief description of this example"
                      className="text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Best For</Label>
                    <Input
                      value={example.best_for || ""}
                      onChange={(e) => handleUpdate(example, "best_for", e.target.value)}
                      placeholder="Who is this service best for?"
                      className="text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs text-destructive">Before</Label>
                      <Input
                        value={example.before_label}
                        onChange={(e) => handleUpdate(example, "before_label", e.target.value)}
                        placeholder="Label"
                        className="text-sm"
                      />
                      <Input
                        value={example.before_metric || ""}
                        onChange={(e) => handleUpdate(example, "before_metric", e.target.value)}
                        placeholder="Metric (e.g., Score: 34)"
                        className="text-sm"
                      />
                      <Input
                        value={example.before_image || ""}
                        onChange={(e) => handleUpdate(example, "before_image", e.target.value)}
                        placeholder="Image URL"
                        className="text-sm"
                      />
                      {example.before_image && (
                        <img
                          src={example.before_image}
                          alt="Before preview"
                          className="w-full h-20 object-cover rounded border"
                        />
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-primary">After</Label>
                      <Input
                        value={example.after_label}
                        onChange={(e) => handleUpdate(example, "after_label", e.target.value)}
                        placeholder="Label"
                        className="text-sm"
                      />
                      <Input
                        value={example.after_metric || ""}
                        onChange={(e) => handleUpdate(example, "after_metric", e.target.value)}
                        placeholder="Metric (e.g., Score: 96)"
                        className="text-sm"
                      />
                      <Input
                        value={example.after_image || ""}
                        onChange={(e) => handleUpdate(example, "after_image", e.target.value)}
                        placeholder="Image URL"
                        className="text-sm"
                      />
                      {example.after_image && (
                        <img
                          src={example.after_image}
                          alt="After preview"
                          className="w-full h-20 object-cover rounded border"
                        />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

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
