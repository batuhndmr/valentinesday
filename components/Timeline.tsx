"use client";

import { timelineItems } from "@/data/timeline";

export function Timeline() {
  return (
    <section id="zaman-cizgisi" className="scroll-mt-20 border-t border-border bg-background px-4 py-16 md:py-20" aria-labelledby="timeline-title">
      <div className="mx-auto max-w-3xl">
        <h2 id="timeline-title" className="text-center font-display text-3xl font-semibold text-foreground md:text-4xl">
          Zaman çizgisi
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-foreground/70">
          Birlikte yazdığımız anlar.
        </p>
        <ul className="mt-10 space-y-8">
          {timelineItems.map((item) => (
            <li key={item.id} className="relative border-l-2 border-accent/30 pl-6">
              <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-accent" aria-hidden />
              <p className="font-display font-medium text-foreground">{item.title}</p>
              <p className="text-sm text-foreground/60">{item.date}</p>
              <p className="mt-1 text-foreground/80">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
