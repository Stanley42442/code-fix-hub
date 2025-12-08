import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StarRating } from "@/components/ui/star-rating";
import { useCreateTestimonial } from "@/hooks/useTestimonials";
import { toast } from "sonner";
import { Loader2, Send, MessageSquarePlus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const TestimonialForm = () => {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [formData, setFormData] = useState({
    category: "",
    quote: "",
    author_name: "",
    author_title: "",
  });

  const createTestimonial = useCreateTestimonial();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.quote.trim() || !formData.author_name.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      await createTestimonial.mutateAsync({
        ...formData,
        rating,
        icon: "Star",
        display_order: 999, // Will be at the end
      });
      
      toast.success("Thank you for your testimonial!");
      setOpen(false);
      setFormData({ category: "", quote: "", author_name: "", author_title: "" });
      setRating(5);
    } catch (error) {
      toast.error("Failed to submit testimonial. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <MessageSquarePlus className="w-4 h-4" />
          Leave a Review
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Your Experience</DialogTitle>
          <DialogDescription>
            We'd love to hear about your experience working with us.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Rating *</Label>
            <StarRating rating={rating} onChange={setRating} size="lg" />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Service Category</Label>
            <Input
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="e.g., Responsive Design, Performance"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quote">Your Review *</Label>
            <Textarea
              id="quote"
              value={formData.quote}
              onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
              placeholder="Tell us about your experience..."
              className="min-h-[100px]"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="author_name">Your Name *</Label>
              <Input
                id="author_name"
                value={formData.author_name}
                onChange={(e) => setFormData({ ...formData, author_name: e.target.value })}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author_title">Title/Company</Label>
              <Input
                id="author_title"
                value={formData.author_title}
                onChange={(e) => setFormData({ ...formData, author_title: e.target.value })}
                placeholder="CEO, Company"
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={createTestimonial.isPending}>
            {createTestimonial.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Submit Review
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
