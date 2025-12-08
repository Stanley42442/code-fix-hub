import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  currentImage: string | null;
  onImageChange: (url: string | null) => void;
  label: string;
  folder?: string;
}

export const ImageUpload = ({ currentImage, onImageChange, label, folder = "examples" }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be less than 5MB");
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("before-after-images")
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from("before-after-images")
        .getPublicUrl(fileName);

      onImageChange(publicUrl);
      toast.success("Image uploaded");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = async () => {
    if (!currentImage) return;
    
    // Extract file path from URL if it's from our storage
    if (currentImage.includes("before-after-images")) {
      try {
        const urlParts = currentImage.split("before-after-images/");
        if (urlParts[1]) {
          await supabase.storage
            .from("before-after-images")
            .remove([urlParts[1]]);
        }
      } catch (error) {
        console.error("Failed to delete from storage:", error);
      }
    }
    
    onImageChange(null);
  };

  return (
    <div className="space-y-2">
      <label className="text-xs text-muted-foreground">{label}</label>
      {currentImage ? (
        <div className="relative">
          <img
            src={currentImage}
            alt={label}
            className="w-full h-20 object-cover rounded border border-border"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-1 right-1 h-6 w-6"
            onClick={handleRemove}
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      ) : (
        <div className="relative">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            disabled={uploading}
          />
          <Button
            variant="outline"
            size="sm"
            className="w-full h-20 flex flex-col gap-1"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span className="text-xs">Upload</span>
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};
