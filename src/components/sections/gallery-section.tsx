"use client";

import * as React from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useState } from "react";

const GALLERY: { src: string; alt: string }[] = [
  { src: "/test-image.jpg", alt: "Alt 1" },
  { src: "/test-image.jpg", alt: "Alt 2" },
  { src: "/test-image.jpg", alt: "Alt 3" },
  { src: "/test-image.jpg", alt: "Alt 4" },
  { src: "/test-image.jpg", alt: "Alt 5" },
  { src: "/test-image.jpg", alt: "Alt 6" },
];

export function GallerySection() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openAt = (i: number) => {
    setActiveIndex(i);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setTimeout(() => setActiveIndex(null), 150);
  };

  const active = activeIndex !== null ? GALLERY[activeIndex] : null;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Галерея RIO
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          Кадри з івентів, рейдів та яскравих моментів нашої спільноти.
        </p>
      </header>

      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {GALLERY.map((img, i) => (
          <figure
            key={i}
            className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-white/5"
          >
            <button
              type="button"
              aria-label={`Відкрити: ${img.alt}`}
              className="group relative h-full w-full"
              onClick={() => openAt(i)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </button>
          </figure>
        ))}
      </div>

      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : close())}>
        <DialogContent
          className="max-w-[90vw] overflow-hidden border-white/10 bg-black p-0 sm:max-w-5xl"
        >
          <VisuallyHidden>
            <DialogTitle>Прев’ю зображення</DialogTitle>
          </VisuallyHidden>

          {active && (
            <div className="relative">
              <Image
                src={active.src}
                alt={active.alt}
                width={1920}
                height={1080}
                className="h-auto w-full select-none"
                priority
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
