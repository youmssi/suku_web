import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GlowOrb } from "./decorative"
import { StrokeText } from "./stroke-text"
import { CTA_SECTION } from "./content"

export function HomeCta() {
    return (
        <section className="relative overflow-hidden py-16 md:py-20">
            <GlowOrb className="right-0 top-1/2 aspect-square w-1/2 -translate-y-1/2 opacity-60" />
            <div className="relative mx-auto max-w-7xl px-6">
                <div className="flex items-center justify-center gap-6 max-lg:flex-col max-lg:text-center lg:items-end lg:justify-between">
                    <div className="max-w-4xl">
                        <p className="sr-only">{CTA_SECTION.eyebrow}</p>
                        <StrokeText text={CTA_SECTION.eyebrow} fontSize={32} className="mb-2 w-28 max-lg:mx-auto" />
                        <h2 className="text-balance text-5xl font-semibold tracking-tight xl:text-6xl">{CTA_SECTION.title}</h2>
                    </div>

                    <Button asChild size="lg" className="shadow-black/10 rounded-full shadow-sm">
                        <Link href={CTA_SECTION.cta.href}>{CTA_SECTION.cta.label}</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
