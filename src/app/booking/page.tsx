import { TextReveal } from "@/components/ui/TextReveal";

export default function Booking() {
    return (
        <div className="w-full min-h-screen pt-40 px-6 md:px-20">
            <TextReveal as="h1" className="text-6xl md:text-8xl font-bold uppercase font-outfit mb-12">
                Booking
            </TextReveal>
            <div className="max-w-2xl text-xl font-space-mono text-deep-charcoal/80">
                <p>Schedule your consultation.</p>
            </div>
        </div>
    )
}
