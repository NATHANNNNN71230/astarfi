import CTAButton from "../_components/CTAButton";
import TiltedImage from "@/components/ui/TiltedImage";
export default function RealisationsPage() {
  // Define a curated set of images for the realisations page. These assets live
  // in the public/realisations folder and illustrate various projects and
  // aesthetics. Feel free to add or remove images as needed.
  const images = [
    "/realisations/img1.jpg",
    "/realisations/img2.jpg",
    "/realisations/img3.jpg",
    "/realisations/img4.jpg",
    "/realisations/img5.jpg",
  ];
  return (
    <main className="relative">
      <div className="container relative z-10 py-20">
        {/* Hero section introducing the case studies */}
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">réalisations</span>
        </h1>
        <p className="mt-3 mx-auto max-w-2xl text-center text-zinc-300 italic">
          Explorez nos projets à travers un parcours immersif. Chaque visuel raconte
          une histoire de collaboration et de créativité.
        </p>
        {/* Ambient light effect behind the heading to add depth */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-20 -z-10 -translate-x-1/2 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"
        />
      </div>
      {/* Horizontally scrollable gallery. On smaller screens the user can swipe to navigate. */}
      <div className="relative z-10 mt-8 overflow-x-auto py-10">
        <div className="mx-auto flex w-max gap-6 px-6 snap-x snap-mandatory">
          {images.map((src, idx) => (
            <div key={idx} className="snap-center">
              {/* Each image is wrapped in a TiltedImage for interactive hover tilt. The width adjusts responsively. */}
              <TiltedImage
                src={src}
                alt={`Réalisations ${idx + 1}`}
                className="h-72 w-[18rem] sm:h-80 sm:w-[22rem] md:h-96 md:w-[26rem]"
              />
            </div>
          ))}
        </div>
      </div>
      {/* Call to action encouraging visitors to discuss their own project */}
      <div className="container relative z-10 mt-8 mb-16 text-center">
        <CTAButton
          href="/contact"
          className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
        >
          Discuter de votre projet
        </CTAButton>
      </div>
    </main>
  );
}
