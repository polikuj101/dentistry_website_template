import { MagneticButton } from "@/components/ui/MagneticButton";
import { TextReveal } from "@/components/ui/TextReveal";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      <section className="relative w-full h-screen flex flex-col justify-end pb-32 px-6 md:px-20">
        <div className="absolute top-1/2 -translate-y-1/2 left-6 md:left-20 z-0 select-none pointer-events-none mix-blend-exclude">
          {/* Background Big Text behind glass? Or interaction? */}
        </div>

        <div className="z-10 bg-blend-difference">
          <div className="overflow-hidden">
            <TextReveal as="h1" className="text-[13vw] md:text-[11vw] font-bold leading-[0.8] tracking-tighter uppercase font-outfit text-deep-charcoal select-none">
              Refractive
            </TextReveal>
          </div>
          <div className="overflow-hidden pl-[5vw]">
            <TextReveal as="h1" className="text-[13vw] md:text-[11vw] font-bold leading-[0.8] tracking-tighter uppercase font-outfit text-transparent bg-clip-text bg-gradient-to-r from-deep-charcoal to-deep-charcoal/0 select-none" delay={0.2}>
              Precision
            </TextReveal>
            {/* Fallback stroke effect via style if needed, but gradient fade is nice "Refractive" feel */}
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row gap-8 items-start justify-between w-full max-w-[90vw] z-10">
          <div className="max-w-md space-y-8">
            <div className="flex flex-col gap-1">
              <TextReveal as="p" className="text-sm md:text-base font-space-mono text-deep-charcoal/70 uppercase leading-relaxed" delay={0.5}>
                Clinical Luxury meets Liquid Art.
              </TextReveal>
              <TextReveal as="p" className="text-sm md:text-base font-space-mono text-deep-charcoal/70 uppercase leading-relaxed" delay={0.6}>
                Experience the future of dental aesthetics.
              </TextReveal>
            </div>

            <MagneticButton>
              Book Appointment <ArrowRight size={16} />
            </MagneticButton>
          </div>

          <div className="text-right hidden md:block">
            <div className="flex flex-col items-end gap-2 font-space-mono text-xs text-deep-charcoal/50 uppercase">
              <span>N 46° 12' 0"</span>
              <span>E 6° 9' 0"</span>
            </div>

            <div className="mt-6 flex flex-col items-end">
              <TextReveal as="p" className="text-sm font-space-mono text-deep-charcoal/60 uppercase" delay={0.7}>
                Scroll to explore
              </TextReveal>
              <TextReveal as="p" className="text-sm font-space-mono text-deep-charcoal/60 uppercase" delay={0.8}>
                the science of smile
              </TextReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer for scroll */}
      <section className="h-[50vh] w-full flex items-center justify-center">
        <span className="font-space-mono text-deep-charcoal/30">[ SCROLL TO REVEAL ]</span>
      </section>
    </div>
  );
}
