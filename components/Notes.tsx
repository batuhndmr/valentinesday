"use client";

import { notes } from "@/data/notes";

export function Notes() {
  return (
    <section id="notlar" className="scroll-mt-20 border-t border-border bg-[var(--color-gold-subtle)]/30 px-4 py-16 md:py-20" aria-labelledby="notes-title">
      <div className="mx-auto max-w-3xl">
        <h2 id="notes-title" className="text-center font-display text-3xl font-semibold text-foreground md:text-4xl">
          Notlar
        </h2>
        <ul className="mt-10 space-y-4">
          {notes.map((note) => (
            <li key={note.id} className="rounded-xl border border-border bg-paper p-4 shadow-paper">
              <p className="font-body text-foreground/90">{note.content}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
