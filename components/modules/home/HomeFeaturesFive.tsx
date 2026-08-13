import { Card } from "@/components/ui/card"
import { ScreenPreview } from "./screen-preview"
import { FEATURES_FIVE_SECTION } from "./content"

export function HomeFeaturesFive() {
    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-4xl text-balance text-4xl font-medium tracking-tight">
                    <span className="text-foreground">{FEATURES_FIVE_SECTION.heading.primary}</span> <br /> {FEATURES_FIVE_SECTION.heading.secondary}
                </h2>
                <div className="mt-8 grid gap-x-3 gap-y-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
                    {FEATURES_FIVE_SECTION.cards.map((card) => (
                        <div key={card.id} className="row-span-2 grid grid-cols-subgrid gap-4">
                            <Card className="aspect-9/12 relative overflow-hidden p-0">
                                <ScreenPreview kind={card.screen} className="absolute inset-4" />
                            </Card>

                            <p className="text-muted-foreground text-balance">
                                <span className="text-foreground">{card.title} </span>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
