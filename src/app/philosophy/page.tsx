import { TextReveal } from "@/components/ui/TextReveal";

export default function Philosophy() {
    return (
        <div className="w-full min-h-screen pt-40 px-6 md:px-20">
            <TextReveal as="h1" className="text-6xl md:text-8xl font-bold uppercase font-outfit mb-12">
                Philosophy
            </TextReveal>
            <div className="max-w-2xl text-xl font-space-mono text-deep-charcoal/80">
                <p className="mb-8">We believe in the intersection of biological science and aesthetic perfection.</p>
            </div>
        </div>
    )
}
