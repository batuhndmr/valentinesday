import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PinboardGallery } from "@/components/PinboardGallery";
import { Letter } from "@/components/Letter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="relative w-full">
        <Hero />
        <PinboardGallery />
        <Letter />
        <Footer />
      </main>
    </>
  );
}
