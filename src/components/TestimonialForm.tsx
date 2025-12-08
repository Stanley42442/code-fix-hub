import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { StarRating } from "@/components/ui/star-rating";
import { useCreateTestimonial } from "@/hooks/useTestimonials";
import { supabase } from "@/integrations/supabase/client";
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

// Rate limiting: track last submission time
const RATE_LIMIT_MS = 60000; // 1 minute between submissions

export const TestimonialForm = () => {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [honeypot, setHoneypot] = useState(""); // Spam protection
  const [lastSubmitTime, setLastSubmitTime] = useState<number>(0);
  const [formData, setFormData] = useState({
    category: "",
    quote: "",
    author_name: "",
    author_title: "",
  });

  const createTestimonial = useCreateTestimonial();

  // Load last submit time from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("lastTestimonialSubmit");
    if (stored) setLastSubmitTime(parseInt(stored, 10));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check - if filled, it's a bot
    if (honeypot) {
      toast.success("Thank you for your testimonial!"); // Fake success for bots
      setOpen(false);
      return;
    }

    // Rate limiting check
    const now = Date.now();
    if (now - lastSubmitTime < RATE_LIMIT_MS) {
      const remaining = Math.ceil((RATE_LIMIT_MS - (now - lastSubmitTime)) / 1000);
      toast.error(`Please wait ${remaining} seconds before submitting another review.`);
      return;
    }

    if (!formData.quote.trim() || !formData.author_name.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Basic content validation
    if (formData.quote.length < 10) {
      toast.error("Please write a more detailed review");
      return;
    }

    try {
      await createTestimonial.mutateAsync({
        ...formData,
        rating,
        icon: "Star",
        display_order: 999,
        status: "pending", // Requires admin approval
      });

      // Send email notification
      try {
        await supabase.functions.invoke("notify-testimonial", {
          body: {
            author_name: formData.author_name,
            author_title: formData.author_title,
            category: formData.category,
            quote: formData.quote,
            rating,
          },
        });
      } catch (emailError) {
        console.error("Failed to send notification email:", emailError);
        // Don't fail the submission if email fails
      }

      // Update rate limit
      setLastSubmitTime(now);
      localStorage.setItem("lastTestimonialSubmit", now.toString());

      toast.success("Thank you! Your review will be visible after approval.");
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
          {/* Honeypot field - hidden from real users */}
          <div className="absolute -left-[9999px] aria-hidden">
            <Label htmlFor="website">Website</Label>
            <Input
              id="website"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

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
              maxLength={100}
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
              maxLength={1000}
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
                maxLength={100}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author_title">Title/Company</Label>
              <Input
                id="author_title"
                value={formData.author_title}
                onChange={(e) => setFormData({ ...formData, author_title: e.target.value })}
                placeholder="CEO, Company"
                maxLength={100}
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
