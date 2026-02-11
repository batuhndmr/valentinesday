"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaylistPlayer } from "./PlaylistPlayer";
import type { GalleryItem } from "@/data/gallery";
import { galleryItems } from "@/data/gallery";

const LED_BG_SRC = "/photos/led_isik.webp";

const galleryItemsWithoutPlaylist = galleryItems.filter(
  (item) => !item.src.includes("music.jpeg")
);

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const ROTATIONS = [-2, 1, -1, 2, 0, -1.5, 1.5, -0.5, 1, -2];
const BLOB_VARIANTS = ["accent", "gold", "muted"] as const;

function PolaroidCard({ item, index }: { item: GalleryItem; index: number }) {
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const [imgError, setImgError] = useState(false);
  const blobVariant = BLOB_VARIANTS[index % BLOB_VARIANTS.length];

  return (
    <div className="relative inline-block w-full max-w-full" style={{ transform: `rotate(${rotation}deg)` }}>
      <span className="brush-blob brush-blob--accent -bottom-2 -right-2 h-[70%] w-[85%] opacity-90" aria-hidden />
      <span
        className={cn(
          "brush-blob -left-1 top-2 h-[50%] w-[60%] opacity-70",
          blobVariant === "gold" && "brush-blob--gold",
          blobVariant === "muted" && "brush-blob--muted",
          blobVariant === "accent" && "brush-blob--accent"
        )}
        aria-hidden
      />
      <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-accent drop-shadow-sm" aria-hidden>
        <Pin className="h-5 w-5 md:h-6 md:w-6" />
      </span>
      <div className={cn("relative z-10 block w-full overflow-hidden rounded-xl border border-border bg-paper p-2", "shadow-paper paper-texture")}>
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-muted">
          {imgError ? (
            <div className="flex h-full items-center justify-center text-foreground/40" aria-hidden>
              <span className="text-sm">[Fotoğraf yüklenemedi]</span>
            </div>
          ) : (
            <Image
              src={item.src}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 260px, 280px"
              onError={() => setImgError(true)}
              loading="lazy"
              decoding="async"
              unoptimized
            />
          )}
        </div>
        <div className="polaroid-caption">
          <p className="font-display text-sm font-medium text-foreground md:text-base">{item.title}</p>
          <p className="mt-0.5 text-xs text-foreground/60">{item.date}</p>
        </div>
      </div>
    </div>
  );
}

export function PinboardGallery() {
  const [items, setItems] = useState<typeof galleryItemsWithoutPlaylist>(galleryItemsWithoutPlaylist);
  useEffect(() => {
    setItems(shuffle([...galleryItemsWithoutPlaylist]));
  }, []);

  return (
    <section
      id="anilar"
      className="relative scroll-mt-20 overflow-hidden bg-[var(--color-gold-subtle)]/50 py-20 md:py-24"
      style={{ backgroundImage: "var(--section-warm)" }}
      aria-labelledby="pinboard-title"
    >
      <div className="pointer-events-none absolute inset-0 z-0 min-h-full w-full opacity-40" aria-hidden style={{
        backgroundImage: `url(${LED_BG_SRC})`,
        backgroundRepeat: "repeat-y",
        backgroundSize: "100% auto",
        backgroundPosition: "top center",
      }} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-8">
        <h2
          id="pinboard-title"
          className="text-center font-display text-3xl font-semibold text-foreground md:text-4xl"
          style={{
            textShadow: "0 1px 2px rgba(255,255,255,0.95), 0 2px 8px rgba(255,255,255,0.8), 0 0 20px rgba(251,247,240,0.9), 0 1px 3px rgba(0,0,0,0.15)",
          }}
        >
          <span className="text-accent">Anı</span> panosu
        </h2>
        <p
          className="mx-auto mt-2 max-w-xl text-center text-sm text-foreground/90 md:text-base"
          style={{
            textShadow: "0 1px 2px rgba(255,255,255,0.9), 0 0 12px rgba(251,247,240,0.85), 0 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          Birlikte biriktirdiğimiz kareler.
        </p>

        <div className="mt-10 flex justify-center">
          <PlaylistPlayer />
        </div>
        <div className="mt-12 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <div key={item.id} className="w-full max-w-[240px] sm:max-w-[260px] lg:max-w-[280px]">
              <PolaroidCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
