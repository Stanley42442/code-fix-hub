import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export const StarRating = ({ rating, onChange, readonly = false, size = "md" }: StarRatingProps) => {
  return (
    <div className={cn("flex gap-0.5", !readonly && "cursor-pointer")}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            sizeClasses[size],
            "transition-colors",
            star <= rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-transparent text-muted-foreground/40",
            !readonly && "hover:text-yellow-400"
          )}
          onClick={() => !readonly && onChange?.(star)}
        />
      ))}
    </div>
  );
};
