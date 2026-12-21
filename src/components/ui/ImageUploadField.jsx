"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { ImageIcon, Loader2, Trash2, UploadCloud } from "lucide-react";
import { uploadImage } from "@/lib/api";
import { CropImage } from "@/components/ui/CropImage";

/**
 * Reusable image field: previews the current photo, uploads a new file to
 * ImgBB through the API (which returns a hosted URL), or lets the user paste
 * a URL/path directly. Used for profile, crop and batch photos.
 */
export function ImageUploadField({
  id,
  label = "Image",
  value = "",
  onValueChange,
  previewSrc,
  placeholder = "/images/products/mango.jpg",
  hint = "",
  disabled = false,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const preview = previewSrc ?? value;

  const upload = async (file) => {
    if (!file || uploading || disabled) return;
    setUploading(true);
    try {
      const result = await uploadImage(file);
      onValueChange?.(result.url);
      toast.success("Image uploaded to ImgBB");
    } catch (error) {
      toast.error(error.message || "Could not upload that image");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    upload(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    if (disabled || uploading) return;
    upload(event.dataTransfer?.files?.[0]);
  };

  return (
    <div>
      <label className="label" htmlFor={`${id}-url`}>{label}</label>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        className="rounded-2xl border border-dashed border-line bg-cream/40 p-3 transition hover:border-leaf/60 sm:p-4"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white sm:h-20 sm:w-28">
            {preview ? (
              <CropImage src={preview} alt={`${label} preview`} className="h-full w-full object-cover" />
            ) : (
              <ImageIcon size={22} className="text-muted" aria-hidden="true" />
            )}
            {uploading && (
              <span className="absolute inset-0 flex items-center justify-center bg-white/80">
                <Loader2 size={20} className="animate-spin text-leaf" />
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={disabled || uploading}
                className="btn-primary !px-4 !py-2 !text-xs"
              >
                {uploading ? (
                  <><Loader2 size={14} className="animate-spin" /> Uploading to ImgBB…</>
                ) : (
                  <><UploadCloud size={14} /> {value ? "Replace image" : "Upload image"}</>
                )}
              </button>
              {value && !uploading && (
                <button
                  type="button"
                  onClick={() => onValueChange?.("")}
                  disabled={disabled}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-muted transition hover:text-rose-600 disabled:opacity-50"
                >
                  <Trash2 size={13} /> Remove
                </button>
              )}
              <span className="text-[11px] text-muted">JPG, PNG, WebP or GIF · up to 20 MB</span>
            </div>

            <input
              id={`${id}-url`}
              className="field text-xs"
              value={value}
              onChange={(event) => onValueChange?.(event.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              aria-label={`${label} URL`}
            />
          </div>
        </div>

        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          tabIndex={-1}
          disabled={disabled}
          onChange={handleFileChange}
        />
        {hint && <p className="mt-2 text-xs text-muted">{hint}</p>}
      </div>
    </div>
  );
}
