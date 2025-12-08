import { useState } from "react";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BeforeAfterExample } from "@/hooks/useBeforeAfterExamples";

interface BeforeAfterGalleryProps {
  examples: BeforeAfterExample[];
}

export const BeforeAfterGallery = ({ examples }: BeforeAfterGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showingAfter, setShowingAfter] = useState(false);

  if (!examples || examples.length === 0) return null;

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setShowingAfter(false);
    setLightboxOpen(true);
  };

  const goToPrevious = () => {
    if (showingAfter) {
      setShowingAfter(false);
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowingAfter(true);
    }
  };

  const goToNext = () => {
    if (!showingAfter) {
      setShowingAfter(true);
    } else if (currentIndex < examples.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowingAfter(false);
    }
  };

  const currentExample = examples[currentIndex];
  const canGoPrevious = currentIndex > 0 || showingAfter;
  const canGoNext = currentIndex < examples.length - 1 || !showingAfter;

  return (
    <>
      {/* Horizontal Scrollable Gallery - constrained width */}
      <div className="mb-6 -mx-2 max-w-full overflow-hidden">
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 px-2 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
          {examples.map((example, index) => (
            <div
              key={example.id}
              className="flex-shrink-0 w-[120px] sm:w-[140px] p-1.5 sm:p-2 rounded-xl bg-background/50 border border-border/50 cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => openLightbox(index)}
            >
              {/* Images row */}
              <div className="flex items-center gap-1.5 mb-2">
                <div className="flex-1 min-w-0">
                  <img
                    src={example.before_image || "/placeholder.svg"}
                    alt={`Before: ${example.before_metric}`}
                    className="w-full h-12 object-cover rounded border border-destructive/20"
                  />
                  <div className="mt-1 text-center">
                    <span className="text-[8px] text-muted-foreground uppercase tracking-wider block leading-tight break-words">
                      {example.before_label}
                    </span>
                    <span className="text-[9px] font-semibold text-destructive block leading-tight break-words" title={example.before_metric || ""}>
                      {example.before_metric}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-2.5 h-2.5 text-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <img
                    src={example.after_image || "/placeholder.svg"}
                    alt={`After: ${example.after_metric}`}
                    className="w-full h-12 object-cover rounded border border-primary/20"
                  />
                  <div className="mt-1 text-center">
                    <span className="text-[8px] text-muted-foreground uppercase tracking-wider block leading-tight break-words">
                      {example.after_label}
                    </span>
                    <span className="text-[9px] font-semibold text-primary block leading-tight break-words" title={example.after_metric || ""}>
                      {example.after_metric}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-background/95 backdrop-blur-xl border-border">
          <div className="relative">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={() => setLightboxOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Navigation */}
            <div className="flex items-center justify-between p-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={goToPrevious}
                disabled={!canGoPrevious}
                className="shrink-0"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <div className="flex-1 px-4">
                {/* Image */}
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden mb-4">
                  <img
                    src={
                      showingAfter
                        ? currentExample?.after_image || "/placeholder.svg"
                        : currentExample?.before_image || "/placeholder.svg"
                    }
                    alt={showingAfter ? "After" : "Before"}
                    className="w-full h-full object-contain"
                  />
                  
                  {/* Label badge */}
                  <div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${
                      showingAfter
                        ? "bg-primary/90 text-primary-foreground"
                        : "bg-destructive/90 text-destructive-foreground"
                    }`}
                  >
                    {showingAfter ? currentExample?.after_label : currentExample?.before_label}
                  </div>
                </div>

                {/* Metric */}
                <div className="text-center">
                  <p
                    className={`text-lg font-semibold ${
                      showingAfter ? "text-primary" : "text-destructive"
                    }`}
                  >
                    {showingAfter
                      ? currentExample?.after_metric
                      : currentExample?.before_metric}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Example {currentIndex + 1} of {examples.length} •{" "}
                    {showingAfter ? "After" : "Before"}
                  </p>
                </div>

                {/* Indicator dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {examples.map((_, idx) => (
                    <div key={idx} className="flex gap-1">
                      <button
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowingAfter(false);
                        }}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          idx === currentIndex && !showingAfter
                            ? "bg-destructive"
                            : "bg-muted-foreground/30"
                        }`}
                      />
                      <button
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowingAfter(true);
                        }}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          idx === currentIndex && showingAfter
                            ? "bg-primary"
                            : "bg-muted-foreground/30"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={goToNext}
                disabled={!canGoNext}
                className="shrink-0"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
