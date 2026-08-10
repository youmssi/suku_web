import { STATS_SECTION } from "./content"

export function HomeStats() {
    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-3xl text-balance text-3xl font-medium tracking-tight md:text-4xl">
                    <span className="text-foreground">{STATS_SECTION.title}</span>
                </h2>

                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {STATS_SECTION.stats.map((stat) => (
                        <div key={stat.label} className="border-border/60 space-y-2 border-t pt-6">
                            <div className="text-foreground text-4xl font-semibold tracking-tight md:text-5xl">
                                {stat.value}
                            </div>
                            <p className="text-foreground text-sm font-medium">{stat.label}</p>
                            <p className="text-muted-foreground text-sm">{stat.caption}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
