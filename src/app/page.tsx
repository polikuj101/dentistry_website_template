"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StaggerText } from "@/components/ui/StaggerText";
import { Marquee } from "@/components/ui/Marquee";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { GlassInput } from "@/components/ui/GlassInput";
import { BoomerangVideo } from "@/components/ui/BoomerangVideo";
import { ArrowRight, Plus, MapPin, Phone, Clock, Stethoscope, Sparkles, ScanFace } from "lucide-react";
import clsx from "clsx";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const heroVideoY = useTransform(scrollY, [0, 1000], [0, 200]); // Parallax
  const heroVideoScale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  // Dispatch video ready event
  const handleVideoLoad = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event('hero-video-ready'));
    }
  };

  return (
    <div ref={containerRef} className="w-full bg-dental-white">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-end pb-32 px-6 md:px-20">
        <motion.div
          style={{ y: heroVideoY, scale: heroVideoScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <BoomerangVideo
            src="/assets/tooth_hero.mp4"
            className="w-full h-full object-cover opacity-90"
            onReady={handleVideoLoad}
          />
          {/* Gradient Mask for blending */}
          <div className="absolute inset-0 bg-gradient-to-t from-dental-white/10 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-deep-charcoal/10" /> {/* Overlay for text contrast */}
        </motion.div>

        <div className="z-10 relative">
          <div className="overflow-hidden">
            <StaggerText as="h1" className="text-[12vw] font-bold leading-[0.85] tracking-tighter uppercase font-outfit text-deep-charcoal mix-blend-multiply">
              Refractive Precision
            </StaggerText>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-end mt-12 gap-8">
            <div className="max-w-md">
              <StaggerText as="p" className="text-lg font-space-mono text-deep-charcoal/80 uppercase mb-8" delay={0.3}>
                The intersection of biological science and aesthetic perfection.
              </StaggerText>
              <MagneticButton onClick={() => (window as any).lenis?.scrollTo('#booking')}>
                Book Appointment
              </MagneticButton>
            </div>
            <div className="hidden md:block text-right font-space-mono text-xs text-deep-charcoal/60">
              SCROLL TO DISCOVER
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO / HIGHLIGHTS */}
      <section className="py-32 px-6 md:px-20 relative z-10 bg-dental-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-outfit leading-tight text-deep-charcoal">
              Reimagining the<br />
              <span className="text-gray-400">Dental Experience</span>
            </h2>
          </div>
          <div className="space-y-12">
            <p className="text-xl md:text-2xl font-outfit text-deep-charcoal/80 leading-relaxed">
              We don't just treat teeth. We engineer smiles using non-invasive, microscopic precision.
              Our philosophy creates blending beauty with functional longevity.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-deep-charcoal/10">
              {[
                { title: "High-Tech", desc: "Non-invasive laser diagnostics." },
                { title: "Pain-Free", desc: "Computer-controlled anesthesia." },
                { title: "Esthetic", desc: "Digital smile design analysis." }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <h3 className="font-space-mono text-sm uppercase text-deep-charcoal font-bold">{item.title}</h3>
                  <p className="font-outfit text-deep-charcoal/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE SEPARATOR */}
      <div className="border-y border-deep-charcoal/5 py-4 bg-gray-50/50">
        <Marquee>
          <span className="text-4xl md:text-6xl font-outfit font-bold text-gray-200 uppercase px-8">Minimal Intervention</span>
          <span className="text-4xl md:text-6xl font-oufit font-bold text-transparent stroke-text uppercase px-8" style={{ WebkitTextStroke: "1px #e5e5e5" }}>Maximum Impact</span>
          <span className="text-4xl md:text-6xl font-outfit font-bold text-gray-200 uppercase px-8">Biomimetic Dentistry</span>
        </Marquee>
      </div>

      {/* 3. SERVICES (Accordion) */}
      <section id="services" className="py-32 px-6 md:px-20 bg-dental-white">
        <div className="flex flex-col gap-0 border-t border-deep-charcoal/20">
          {[
            { id: "01", title: "Cosmetic Reconstruction", icon: Sparkles, img: "/assets/cosmetic.jpg" },
            { id: "02", title: "Microscopic Endodontics", icon: Stethoscope, img: "/assets/micro.jpg" },
            { id: "03", title: "Digital Orthodontics", icon: ScanFace, img: "/assets/ortho.jpg" }
          ].map((service) => (
            <ServiceItem key={service.id} service={service} />
          ))}
        </div>
      </section>

      {/* 4. TEAM (Sticky Layout) */}
      <section id="team" className="py-32 px-6 md:px-20 bg-gray-50">
        <div className="flex flex-col md:flex-row gap-20">
          {/* STICKY LEFT COLUMN */}
          <div className="w-full md:w-1/3 md:h-screen md:sticky md:top-32 flex flex-col justify-center space-y-8">
            <h2 className="text-5xl md:text-7xl font-outfit font-bold uppercase text-deep-charcoal">The<br />Architects</h2>
            <p className="font-outfit text-lg text-deep-charcoal/70">
              Led by Dr. Sarah Vance, our team combines artistic vision with medical rigor.
              We are published authors, international speakers, and obsessive perfectionists.
            </p>
            <MagneticButton variant="outline">Meet the Fellowship</MagneticButton>
          </div>

          {/* SCROLLABLE RIGHT COLUMN */}
          <div className="w-full md:w-2/3 space-y-32 pt-20 md:pt-0">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group">
                <ImageReveal src={`/assets/doctor-${i}.jpg`} alt="Doctor" aspectRatio="aspect-[3/4]" className="mb-6" />
                <h3 className="text-3xl font-outfit text-deep-charcoal">Dr. Name Surname</h3>
                <p className="font-space-mono text-sm text-deep-charcoal/50 uppercase mt-2">DDS, PhD, MSc (Prosthodontics)</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PATIENT INFO / TRUST */}
      <section className="py-20 bg-dental-white overflow-hidden">
        <div className="mb-12 text-center font-space-mono text-xs uppercase text-deep-charcoal/40 tracking-widest">Trust Signals</div>
        <Marquee reverse>
          {/* Placeholders for logos */}
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-32 h-12 bg-gray-100 rounded flex items-center justify-center text-gray-300 font-bold mx-8">
              INSURANCE
            </div>
          ))}
        </Marquee>
      </section>

      {/* 6. FOOTER / CONTACT */}
      <section id="contact" className="py-32 px-6 md:px-20 bg-deep-charcoal text-white relative overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
          <div className="space-y-12">
            <h2 className="text-5xl md:text-7xl font-outfit font-bold uppercase">Initiate<br />Protocol</h2>
            <div className="space-y-8 max-w-sm">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 text-cyan-300" />
                <div>
                  <p className="font-outfit text-lg">123 Refractive Blvd, Floor 44</p>
                  <p className="font-outfit text-gray-400">New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 text-cyan-300" />
                <p className="font-outfit text-lg">+1 (555) 000-0000</p>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="mt-1 text-cyan-300" />
                <p className="font-outfit text-gray-400">Mon-Fri: 09:00 - 18:00</p>
              </div>
            </div>
          </div>

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <GlassInput label="First Name" />
              <GlassInput label="Last Name" />
            </div>
            <GlassInput label="Email Address" type="email" />
            <GlassInput label="Message" isTextArea />
            <div className="pt-8">
              <MagneticButton variant="ghost" className="bg-white text-deep-charcoal hover:bg-cyan-300">
                Send Transmission
              </MagneticButton>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

// Sub-component for Service Accordion
const ServiceItem = ({ service }: { service: any }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-deep-charcoal/20 cursor-pointer overflow-hidden"
      onHoverStart={() => setIsOpen(true)}
      onHoverEnd={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="py-8 bg-transparent hover:bg-gray-50 transition-colors flex items-center justify-between group px-4">
        <div className="flex items-center gap-8">
          <span className="font-space-mono text-deep-charcoal/40 text-sm md:text-base">{service.id}</span>
          <h3 className="text-2xl md:text-4xl font-outfit text-deep-charcoal group-hover:translate-x-4 transition-transform duration-300">
            {service.title}
          </h3>
        </div>
        <div className={clsx("transition-transform duration-300", isOpen ? "rotate-45" : "rotate-0")}>
          <Plus size={32} className="text-deep-charcoal/50" />
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
            className="px-4 md:pl-20 pb-8 flex flex-col md:flex-row gap-8 items-start"
          >
            <div className="flex-1 max-w-lg">
              <p className="font-outfit text-deep-charcoal/70 mb-6">
                Advanced procedures using state-of-the-art technology to ensure precision and comfort.
              </p>
              <div className="text-sm font-space-mono underline decoration-cyan-300 underline-offset-4 text-deep-charcoal">
                EXPLORE PROCEDURE
              </div>
            </div>
            <div className="w-full md:w-64 h-40 relative rounded-lg overflow-hidden hidden md:block">
              {/* Image placeholder since we define sources but ImageReveal needs props */}
              <div className="w-full h-full bg-gray-200" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
