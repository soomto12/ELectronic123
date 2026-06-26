"use client";

import { type ChangeEvent, useEffect, useRef, useState } from "react";

type PickedImage = {
  file: File;
  url: string;
};

export function ImagePicker({ name }: { name: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<PickedImage[]>([]);

  useEffect(() => {
    const dataTransfer = new DataTransfer();
    for (const image of images) {
      dataTransfer.items.add(image.file);
    }
    if (inputRef.current) {
      inputRef.current.files = dataTransfer.files;
    }
  }, [images]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setImages((current) => [...current, ...picked]);
  }

  function removeImage(url: string) {
    setImages((current) => {
      const target = current.find((image) => image.url === url);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((image) => image.url !== url);
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        id={name}
        name={name}
        type="file"
        accept="image/*"
        multiple
        onChange={handleChange}
        className="rounded-lg border border-gold/20 bg-transparent px-4 py-3 text-sm text-foreground file:mr-3 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-1.5 file:text-xs file:font-semibold file:text-background focus:border-gold focus:outline-none"
      />
      <p className="text-xs text-foreground/40">
        Selecting files again adds to your selection — pick images one batch
        at a time and they&apos;ll stack up below.
      </p>

      {images.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((image) => (
            <div key={image.url} className="group relative aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.file.name}
                className="h-full w-full rounded-lg border border-gold/20 object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(image.url)}
                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs text-gold opacity-0 ring-1 ring-gold/40 transition-opacity group-hover:opacity-100"
                aria-label={`Remove ${image.file.name}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
