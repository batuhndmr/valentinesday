"use client";

/**
 * Sana — mektup görünümünde romantik mesaj.
 */

export function Letter() {
  return (
    <section
      id="sana"
      className="scroll-mt-20 border-t border-border bg-background px-4 py-16 md:py-24"
      aria-labelledby="letter-title"
    >
      <div className="mx-auto max-w-2xl">
        {/* Mektup kâğıdı */}
        <article
          className="relative overflow-hidden rounded-lg border border-border bg-paper p-8 shadow-paper md:p-12 paper-texture"
          style={{ boxShadow: "var(--shadow-paper)" }}
        >
          {/* Tarih (mektuplarda sağ üst) */}
          <p className="text-right font-body text-sm text-foreground/60">
            14 Şubat 2026
          </p>

          {/* Hitap */}
          <h2
            id="letter-title"
            className="mt-6 font-display text-2xl font-semibold text-foreground md:text-3xl"
          >
            Sana…
          </h2>

          {/* Mektup gövdesi — sola hizalı, paragraf boşlukları */}
          <div className="mt-8 space-y-5 text-left font-body text-foreground/90 leading-relaxed md:text-lg">
            <p>
              Altı ay önce bir kıvılcımla başlayan her şey, ilk sarılışımızla gerçek oldu. O günden beri
              her “ilk”imiz seninle: ilk kamp, ilk yolculuk, ilk dönme dolap, ilk yılbaşı, ilk karlı gün…
              Hepsi seninle anlamlı.
            </p>
            <p>
              Bir doğum günü hediyesinin bir gün böyle bir site yaptıracağını kim tahmin edebilirdi ki?
              Sen o gün benim hayatıma da doğdun sevgilim. Birlikte yediğimiz yemekler, dinlediğimiz
              şarkılar, güldüğümüz anlar — hepsi bu karelerde ve hepsi seninle. Ve tabiki bizim şebeğimiz,
              kar tanesi  Winter; o da hep bizim hikayemizin bir parçası.
            </p>
            <p>
              İlk 14 Şubatımız kutlu olsun. Bundan sonraki her “ilk” ve her “hep” de seninle — kar tanemiz Winter’la birlikte — olsun.
            </p>
            <p className="pt-4 font-display text-accent md:text-xl">
              Seni seviyorum.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
