import { Card } from "@/components/ui/card"
import { ScreenPreview } from "./screen-preview"
import { FEATURES_FOUR_SECTION } from "./content"

export function HomeFeaturesFour() {
    const [wide, narrow] = FEATURES_FOUR_SECTION.cards

    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-4xl text-balance text-4xl font-medium tracking-tight">
                    <span className="text-foreground">{FEATURES_FOUR_SECTION.heading.primary}</span> <br /> {FEATURES_FOUR_SECTION.heading.secondary}
                </h2>
                <div className="mt-8 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card className="aspect-3/2 after:border-foreground/5 relative overflow-hidden p-0 ring-0 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border">
                            <div className="relative z-10 max-w-md p-8">
                                <p className="text-foreground/75 text-balance text-lg">
                                    <span className="text-foreground font-medium">{wide.title} </span>
                                    {wide.description}
                                </p>
                            </div>
                            <ScreenPreview kind={wide.screen} className="absolute inset-x-8 bottom-0 max-w-sm opacity-90" />
                        </Card>
                    </div>

                    <Card className="bg-primary/[0.04] relative h-full min-h-96 overflow-hidden p-0">
                        <div className="relative z-10 max-w-sm p-8">
                            <p className="text-balance text-lg">
                                <span className="font-medium">{narrow.title} </span>
                                {narrow.description}
                            </p>
                        </div>
                        <ScreenPreview kind={narrow.screen} className="absolute inset-x-6 bottom-6" />
                    </Card>
                </div>
            </div>
        </section>
    )
}
