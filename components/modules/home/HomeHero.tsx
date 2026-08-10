import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HERO, TRUST_BADGES } from "./content"
import { ScreenPreview } from "./screen-preview"

export function HomeHero() {
    return (
        <section className="pb-20 pt-40 md:pt-48">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="border-primary/20 bg-primary/5 text-primary mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium">
                        <ShieldCheck className="size-3.5" />
                        {HERO.eyebrow}
                    </div>

                    <h1 className="text-balance text-4xl font-medium tracking-tight md:text-6xl">{HERO.title}</h1>

                    <p className="text-muted-foreground mx-auto mt-6 text-balance text-lg">{HERO.subtitle}</p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button asChild size="lg" className="rounded-full">
                            <Link href={HERO.primaryCta.href}>{HERO.primaryCta.label}</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="rounded-full">
                            <Link href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</Link>
                        </Button>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                        {TRUST_BADGES.map((badge) => (
                            <span key={badge} className="text-muted-foreground flex items-center gap-1.5 text-sm">
                                <span className="bg-primary size-1.5 rounded-full" />
                                {badge}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto mt-16 max-w-4xl">
                    <p className="text-muted-foreground mb-3 text-center text-sm">{HERO.previewLabel}</p>
                    <ScreenPreview kind="transcript" className="mx-auto max-w-2xl" />
                </div>
            </div>
        </section>
    )
}
