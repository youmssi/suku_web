import { Badge } from "@/components/ui/badge"
import { TECH_STACK_SECTION } from "./content"

export function HomeTechStack() {
    return (
        <section className="border-border/60 border-t py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight md:text-4xl">
                    {TECH_STACK_SECTION.title}
                </h2>
                <p className="text-muted-foreground mt-3 max-w-2xl text-balance text-lg">{TECH_STACK_SECTION.subtitle}</p>

                <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
                    {TECH_STACK_SECTION.columns.map((column) => (
                        <div key={column.name}>
                            <h3 className="text-muted-foreground mb-4 text-sm font-medium uppercase tracking-wide">
                                {column.name}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {column.items.map((item) => (
                                    <Badge key={item} variant="outline" className="rounded-full px-3 py-1 text-xs font-normal">
                                        {item}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
