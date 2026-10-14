"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { UploadCloud, Image as ImageIcon, Trash2, Link as LinkIcon, Check, AlertCircle, RefreshCw } from "lucide-react";

interface GraphicUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  altValue?: string;
  onAltChange?: (alt: string) => void;
  helperText?: string;
  aspectRatio?: "video" | "square" | "wide" | "auto";
  allowUrlInput?: boolean;
  className?: string;
}

export default function GraphicUploadField({
  label,
  value,
  onChange,
  altValue,
  onAltChange,
  helperText,
  aspectRatio = "video",
  allowUrlInput = true,
  className = "",
}: GraphicUploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showUrlField, setShowUrlField] = useState(!value.startsWith("data:") && !value.startsWith("/uploads/"));
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Compress image client-side to ensure fast performance and offline fallback
  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      // SVGs don't need raster compression
      if (file.type === "image/svg+xml") {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new window.Image();
        img.onload = () => {
          const maxDim = 1920;
          let width = img.width;
          let height = img.height;

          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(e.target?.result as string);
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL("image/webp", 0.85);
          resolve(dataUrl);
        };
        img.onerror = reject;
        img.src = e.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select an image file (PNG, JPG, WebP, SVG)");
      return;
    }

    setIsUploading(true);
    setErrorMsg(null);

    try {
      // 1. Try uploading to local /api/upload for persistent file storage
      const formData = new FormData();
      formData.append("file", file);

      let uploadedUrl: string | null = null;
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (res.ok) {
          const data = await res.json();
          if (data.url) {
            uploadedUrl = data.url;
          }
        }
      } catch (uploadErr) {
        // Fallback to client-side data URL
      }

      // If server upload failed or returned no URL, use client-side compressed base64
      if (!uploadedUrl) {
        uploadedUrl = await compressImage(file);
      }

      onChange(uploadedUrl);

      // Auto-populate Alt text if empty and file name exists
      if (onAltChange && (!altValue || altValue.trim() === "")) {
        const cleanName = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
        onAltChange(cleanName);
      }
    } catch (err: any) {
      console.error("Graphic processing failed", err);
      setErrorMsg("Failed to process graphic. Please try another file or enter URL.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const aspectClass =
    aspectRatio === "video"
      ? "aspect-video"
      : aspectRatio === "square"
      ? "aspect-square"
      : aspectRatio === "wide"
      ? "aspect-[21/9]"
      : "min-h-[160px]";

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200">
          {label}
        </label>
        {allowUrlInput && (
          <button
            type="button"
            onClick={() => setShowUrlField(!showUrlField)}
            className="text-[11px] text-brand-pink hover:underline flex items-center space-x-1 cursor-pointer font-medium"
          >
            <LinkIcon className="w-3 h-3" />
            <span>{showUrlField ? "Hide Custom URL" : "Enter Direct URL"}</span>
          </button>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Graphic Preview or Dropzone */}
      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-900/40 group shadow-sm">
          <div className={`relative w-full ${aspectClass} max-h-[260px] flex items-center justify-center bg-slate-100 dark:bg-[#0c0c16]`}>
            <Image
              src={value}
              alt={altValue || label}
              fill
              className="object-contain p-2"
              unoptimized
            />
          </div>

          {/* Action Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm p-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white text-slate-900 text-xs font-bold flex items-center space-x-1.5 shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-brand-pink" />
              <span>Change Graphic</span>
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              className="px-3.5 py-2 rounded-xl bg-red-500/90 hover:bg-red-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Remove</span>
            </button>
          </div>

          {/* Badge indicator */}
          <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] text-white font-mono flex items-center space-x-1">
            <Check className="w-3 h-3 text-emerald-400" />
            <span className="truncate max-w-[200px]">{value.slice(0, 30)}...</span>
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
            isDragging
              ? "border-brand-pink bg-brand-pink/10 scale-[1.01]"
              : "border-slate-200 dark:border-white/10 hover:border-brand-pink/50 bg-slate-50/70 dark:bg-white/[0.02] hover:bg-brand-pink/[0.02]"
          }`}
        >
          {isUploading ? (
            <div className="py-4 flex flex-col items-center space-y-2">
              <RefreshCw className="w-8 h-8 text-brand-pink animate-spin" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Optimizing & Uploading Graphic...
              </p>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-brand-pink/15 text-brand-pink flex items-center justify-center shadow-inner">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Click to upload or drag & drop graphic
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  WebP, PNG, JPG, or SVG • Optimized automatically
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Direct URL Input if toggled */}
      {showUrlField && (
        <div className="space-y-1 pt-1">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="e.g. /images/hero-banner.jpg or https://images.unsplash.com/..."
              className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 font-mono text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
            />
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-white/[0.05]"
                title="Clear URL"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Alt Text Input */}
      {onAltChange && (
        <div className="pt-1">
          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
            Graphic Alt Text (SEO & Accessibility)
          </label>
          <input
            type="text"
            value={altValue || ""}
            onChange={(e) => onAltChange(e.target.value)}
            placeholder="Descriptive explanation of graphic for Google & screen readers..."
            className="w-full px-3 py-1.5 rounded-xl text-xs bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-brand-pink"
          />
        </div>
      )}

      {/* Error message */}
      {errorMsg && (
        <div className="flex items-center space-x-1.5 text-xs text-red-500">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Helper text */}
      {helperText && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
          {helperText}
        </p>
      )}
    </div>
  );
}
