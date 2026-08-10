import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { DEPLOYMENT_SECTION } from "./content"

export function HomeDeployment() {
    return (
        <section id="deployment" className="border-border/60 scroll-mt-24 border-t py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight md:text-4xl">
                    {DEPLOYMENT_SECTION.title}
                </h2>
                <p className="text-muted-foreground mt-3 max-w-2xl text-balance text-lg">{DEPLOYMENT_SECTION.subtitle}</p>

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {DEPLOYMENT_SECTION.models.map((model) => (
                        <Card key={model.id} className="border-border/60 gap-3 p-6 shadow-none">
                            <Badge variant="secondary" className="w-fit rounded-full">
                                {model.badge}
                            </Badge>
                            <p className="text-foreground text-lg font-medium">{model.name}</p>
                            <p className="text-muted-foreground text-sm text-balance">{model.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
