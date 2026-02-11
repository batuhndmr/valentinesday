"use client";

import { Heart } from "lucide-react";

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-sm"
      role="banner"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 md:py-5">
        <p className="hidden min-w-0 flex-1 text-left font-body text-sm font-medium italic tracking-wide text-accent sm:block md:text-base">
          İlk 14 Şubatımız
        </p>
        <span className="flex-1 sm:hidden" aria-hidden />

        <div className="mx-8 flex shrink-0 items-center gap-2 font-display text-xl font-semibold text-foreground sm:mx-12 sm:gap-2.5 sm:text-2xl md:mx-16 md:text-3xl">
          <span>Batuhan</span>
          <Heart className="h-5 w-5 fill-accent text-accent sm:h-6 sm:w-6" aria-hidden />
          <span>Sude</span>
        </div>

        <p className="hidden min-w-0 flex-1 text-right font-body text-sm font-medium tracking-wide text-accent-gold sm:block md:text-base">
          Kutlu olsun
        </p>
        <span className="flex-1 sm:hidden" aria-hidden />
      </div>
    </header>
  );
}
