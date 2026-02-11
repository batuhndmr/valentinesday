"use client";

import { useState } from "react";
import { Images, Heart } from "lucide-react";

// Sağda kart gibi üst üste: arka hero_arka_plan, önde hero (şeffaf)
const HERO_BACK = "/photos/hero_arka_plan.jpeg";
const HERO_FRONT = "/photos/hero.jpeg";

const links = [
  { href: "#anilar", label: "Anılar", icon: Images },
  { href: "#sana", label: "Sana", icon: Heart },
];

export function Hero() {
  const [backError, setBackError] = useState(false);
  const [frontError, setFrontError] = useState(false);

  return (
    <section
      className="relative overflow-hidden px-4 py-16 md:py-24"
      style={{ background: "var(--hero-bg)" }}
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        {/* Sol: metin */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-display text-4xl font-semibold text-foreground md:text-5xl">
            Her şeyin başladığı o gün…
          </h1>
          <p className="mt-4 font-body text-foreground/80 md:text-lg leading-relaxed">
            Bir küçük doğum günü hediyesinin bir gün böyle bir site yaptıracağını kim tahmin edebilirdi ki…
          </p>
          <p className="mt-3 font-body text-foreground/90 md:text-lg font-medium">
            Sen o gün benim hayatıma da doğdun sevgilim.
          </p>
          <nav className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start" aria-label="Sayfa içi gezinme">
            {links.map(({ href, label, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-paper px-4 py-2 text-sm font-medium text-foreground shadow-paper transition hover:shadow-paper-hover"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Sağ: tek kart içinde iki görsel üst üste — ön daha belli, arka daha arka plan hissi; kart büyük */}
        <div className="relative flex-shrink-0">
          <div className="relative flex h-[340px] w-[260px] items-center justify-center overflow-hidden rounded-xl border border-border bg-paper p-2 shadow-paper sm:h-[380px] sm:w-[300px] md:h-[420px] md:w-[340px]">
            <div className="relative h-full w-full">
              {/* Arka görsel (belirgin, öndekinin arkasında) */}
              {!backError && (
                <img
                  src={HERO_BACK}
                  alt=""
                  className="absolute inset-0 h-full w-full rounded-lg object-cover object-center opacity-95"
                  onError={() => setBackError(true)}
                />
              )}
              {/* Ön görsel (arkadaki bunun arkasından görünsün diye biraz şeffaf) */}
              {!frontError && (
                <img
                  src={HERO_FRONT}
                  alt=""
                  className="absolute inset-0 h-full w-full rounded-lg object-cover object-center opacity-80"
                  onError={() => setFrontError(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
