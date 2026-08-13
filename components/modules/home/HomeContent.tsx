import { Cpu, Zap } from "lucide-react"
import { CONTENT_SECTION } from "./content"

const icons = [Zap, Cpu]

export function HomeContent() {
    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
                    <h2 className="max-w-md text-balance text-4xl font-medium tracking-tight lg:text-5xl">{CONTENT_SECTION.heading}</h2>
                    <div className="space-y-6 lg:space-y-12">
                        <p className="text-muted-foreground text-balance text-lg">{CONTENT_SECTION.paragraph}</p>

                        <div className="grid gap-4 pt-6 sm:grid-cols-2">
                            {CONTENT_SECTION.blurbs.map((blurb, index) => {
                                const Icon = icons[index]
                                return (
                                    <p key={blurb.label} className="text-muted-foreground text-balance text-lg">
                                        <span className="text-foreground font-medium">
                                            <Icon className="inline size-4 -translate-y-0.5" /> {blurb.label}
                                        </span>{" "}
                                        {blurb.text}
                                    </p>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
