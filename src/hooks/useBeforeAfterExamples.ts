import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface BeforeAfterExample {
  id: string;
  service_key: string;
  before_label: string;
  after_label: string;
  before_metric: string | null;
  after_metric: string | null;
  before_image: string | null;
  after_image: string | null;
  display_order: number;
  description: string | null;
  best_for: string | null;
}

export const useBeforeAfterExamples = (serviceKey?: string) => {
  return useQuery({
    queryKey: ["before_after_examples", serviceKey],
    queryFn: async () => {
      let query = supabase
        .from("before_after_examples")
        .select("*")
        .order("display_order", { ascending: true });

      if (serviceKey) {
        query = query.eq("service_key", serviceKey);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as BeforeAfterExample[];
    },
  });
};

export const useUpdateBeforeAfterExample = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (example: Partial<BeforeAfterExample> & { id: string }) => {
      const { id, ...updates } = example;
      const { error } = await supabase
        .from("before_after_examples")
        .update(updates)
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["before_after_examples"] });
      toast.success("Example updated");
    },
    onError: () => {
      toast.error("Failed to update example");
    },
  });
};

export const useCreateBeforeAfterExample = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (example: Omit<BeforeAfterExample, "id">) => {
      const { error } = await supabase
        .from("before_after_examples")
        .insert(example);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["before_after_examples"] });
      toast.success("Example added");
    },
    onError: () => {
      toast.error("Failed to add example");
    },
  });
};

export const useDeleteBeforeAfterExample = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("before_after_examples")
        .delete()
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["before_after_examples"] });
      toast.success("Example deleted");
    },
    onError: () => {
      toast.error("Failed to delete example");
    },
  });
};
