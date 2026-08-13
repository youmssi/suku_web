import Link from "next/link"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { GridPattern } from "./decorative"
import { HERO, HERO_TRUST } from "./content"

interface TranscriptCardProps {
    className?: string
    cardClassName?: string
    rightMaskClassName?: string
}

function TranscriptCard({ className, cardClassName, rightMaskClassName }: TranscriptCardProps) {
    return (
        <div aria-hidden className={cn("absolute inset-0 z-10 m-auto size-fit", className)}>
            <div className="border-foreground/25 mask-radial-from-bottom-left mask-radial-from-65% mask-radial-[100%_60%] absolute inset-y-0 left-0 z-10 aspect-video rounded-l-2xl border-l border-t" />
            <div
                className={cn(
                    "border-foreground/25 mask-radial-from-bottom-right mask-radial-from-65% mask-radial-[60%_100%] absolute inset-y-0 right-0 z-10 aspect-video rounded-r-2xl border-r border-t",
                    rightMaskClassName,
                )}
            />

            <div className="relative overflow-hidden rounded-2xl border border-zinc-900/50 shadow-2xl shadow-black ring ring-black/50">
                <div className={cn("relative z-10 rounded-2xl p-2 pr-32 backdrop-blur dark:bg-zinc-900/80", cardClassName)}>
                    <div className="flex gap-2">
                        <div className="before:border-foreground/20 bg-primary/10 text-primary size-18 relative flex items-center justify-center overflow-hidden rounded-xl text-lg font-bold shadow-md before:absolute before:inset-0 before:rounded-xl before:border">
                            S
                        </div>
                        <div className="py-1 pr-4">
                            <div className="text-sm font-medium">{HERO.previewName}</div>
                            <div className="mt-1.5 flex items-center gap-3">
                                <div>
                                    <div className="text-foreground/50 text-xs">General GPA</div>
                                    <div className="mt-0.5 text-sm font-semibold">15.42</div>
                                </div>
                                <div className="bg-border h-7 w-px" />
                                <div>
                                    <div className="text-foreground/50 text-xs">Mention</div>
                                    <div className="mt-0.5 text-sm font-semibold">Bien</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export function HomeHero() {
    return (
        <main>
            <section className="relative overflow-hidden pb-24 pt-40 md:pt-56">
                <GridPattern className="mask-b-from-30%" />
                <div className="relative mx-auto max-w-7xl px-6">
                    <div>
                        <h1 className="text-balance text-center text-4xl font-medium tracking-tight md:text-5xl">
                            {HERO.titleLine1} <br /> <span className="text-muted-foreground">{HERO.titleLine2}</span>
                        </h1>
                        <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-balance text-center text-lg">{HERO.subtitle}</p>

                        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                            <Button asChild size="lg" className="shadow-black/10 rounded-full shadow-sm">
                                <Link href={HERO.primaryCta.href}>{HERO.primaryCta.label}</Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="shadow-black/10 ring-foreground/10 rounded-full shadow-sm ring-1"
                            >
                                <Link href={HERO.secondaryCta.href}>{HERO.secondaryCta.label}</Link>
                            </Button>
                        </div>
                    </div>

                    <div className="sm:aspect-3/2 relative mx-auto mt-6 aspect-square max-w-4xl overflow-hidden">
                        <TranscriptCard className="scale-85 z-11" cardClassName="bg-card/75" rightMaskClassName="border-foreground/35" />

                        <div
                            aria-hidden
                            className="from-primary/15 via-secondary/40 to-background mask-x-from-80% mask-y-from-80% size-full bg-gradient-to-br max-sm:scale-150"
                        />
                    </div>
                </div>

                <div className="mt-12">
                    <p className="text-muted-foreground text-center text-lg">{HERO_TRUST.label}</p>

                    <div className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-6">
                        {HERO_TRUST.metrics.map((metric) => (
                            <div key={metric.label} className="flex items-center gap-2">
                                <Star className="fill-primary text-primary size-5" />
                                <p className="text-foreground text-lg font-medium">
                                    <span>{metric.score}</span> {metric.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}
