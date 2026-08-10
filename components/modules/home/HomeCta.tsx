import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTA_SECTION } from "./content"

export function HomeCta() {
    return (
        <section className="border-border/60 border-t py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="border-primary/15 bg-primary/5 rounded-2xl border p-10 text-center md:p-16">
                    <p className="text-primary text-sm font-medium uppercase tracking-wide">{CTA_SECTION.eyebrow}</p>
                    <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                        {CTA_SECTION.title}
                    </h2>
                    <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-balance text-lg">
                        {CTA_SECTION.subtitle}
                    </p>
                    <Button asChild size="lg" className="mt-8 rounded-full">
                        <Link href={CTA_SECTION.cta.href}>{CTA_SECTION.cta.label}</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
