// src/components/ImageUploader.tsx

import { useState, useRef } from 'react';
import { Upload, X, Star } from 'lucide-react';
import { uploadProductImage } from '../lib/supabase';

export interface UploadedImage {
  url: string;
  isPrimary: boolean;
}

interface Props {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  maxImages?: number;
}

export default function ImageUploader({ images, onChange, maxImages = 6 }: Props) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError('');

    const remaining = maxImages - images.length;
    if (remaining <= 0) {
      setUploadError(`Maximum ${maxImages} images allowed`);
      return;
    }

    const filesToUpload = Array.from(files).slice(0, remaining);

    // Validate types
    const invalid = filesToUpload.filter(
      f => !['image/jpeg', 'image/png', 'image/webp'].includes(f.type)
    );
    if (invalid.length > 0) {
      setUploadError('Only JPG, PNG, and WebP images are allowed');
      return;
    }

    // Validate sizes (max 5MB each)
    const tooBig = filesToUpload.filter(f => f.size > 5 * 1024 * 1024);
    if (tooBig.length > 0) {
      setUploadError('Each image must be under 5MB');
      return;
    }

    setUploading(true);

    try {
      const uploaded: UploadedImage[] = [];

      for (const file of filesToUpload) {
        const url = await uploadProductImage(file);
        uploaded.push({
          url,
          isPrimary: images.length === 0 && uploaded.length === 0, // First image is primary
        });
      }

      onChange([...images, ...uploaded]);
    } catch (err: any) {
      setUploadError(err.message || 'Upload failed. Check your Supabase storage policies.');
    } finally {
      setUploading(false);
      // Reset input so same file can be re-uploaded
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const setPrimary = (index: number) => {
    onChange(images.map((img, i) => ({ ...img, isPrimary: i === index })));
  };

  const removeImage = (index: number) => {
    const next = images.filter((_, i) => i !== index);
    // If removed image was primary, make first image primary
    if (images[index].isPrimary && next.length > 0) {
      next[0].isPrimary = true;
    }
    onChange(next);
  };

  return (
    <div className="space-y-4">

      {/* Uploaded Images Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img, i) => (
            <div key={i} className="relative group aspect-square bg-[#dfdede] border border-[#d4d4d4] overflow-hidden">
              <img
                src={img.url}
                alt={`Product image ${i + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                {/* Set primary */}
                <button
                  type="button"
                  onClick={() => setPrimary(i)}
                  title="Set as primary"
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    img.isPrimary
                      ? 'bg-yellow-400 text-black'
                      : 'bg-white/80 text-black hover:bg-yellow-400'
                  }`}
                >
                  <Star size={13} fill={img.isPrimary ? 'currentColor' : 'none'} />
                </button>

                {/* Remove */}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  title="Remove image"
                  className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center hover:bg-[#ef4444] hover:text-white transition-colors"
                >
                  <X size={13} />
                </button>
              </div>

              {/* Primary badge */}
              {img.isPrimary && (
                <div className="absolute top-1.5 left-1.5 bg-yellow-400 text-black text-[9px] font-bold px-1.5 py-0.5 rounded">
                  PRIMARY
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Zone */}
      {images.length < maxImages && (
        <div
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => {
            e.preventDefault();
            setDragOver(false);
            handleFiles(e.dataTransfer.files);
          }}
          onClick={() => !uploading && inputRef.current?.click()}
          className={`border-2 border-dashed rounded-sm px-6 py-10 text-center cursor-pointer transition-colors ${
            dragOver
              ? 'border-black bg-[#dfdede]'
              : 'border-[#d4d4d4] hover:border-black hover:bg-[#fafafa]'
          } ${uploading ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={e => handleFiles(e.target.files)}
            disabled={uploading}
          />

          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              {/* Spinner */}
              <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-[#737373]">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={24} className="text-[#737373]" />
              <div>
                <p className="text-sm font-medium">
                  Drop images here or <span className="underline">browse</span>
                </p>
                <p className="text-xs text-[#737373] mt-1">
                  JPG, PNG, WebP · Max 5MB each · Up to {maxImages} images
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {uploadError && (
        <p className="text-xs text-[#ef4444] bg-red-50 border border-[#ef4444] px-3 py-2">
          {uploadError}
        </p>
      )}

      {/* Helper text */}
      {images.length > 0 && (
        <p className="text-xs text-[#737373]">
          ★ = primary image shown on product cards. Hover an image to change.
        </p>
      )}
    </div>
  );
}