"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { FEATURES_SECTION, type FeatureDetail } from "./content"
import { ScreenPreview } from "./screen-preview"

function FeatureList({ items }: { items: string[] }) {
    return (
        <ul className="text-muted-foreground mt-8 divide-y *:flex *:items-center *:gap-3 *:py-3">
            {items.map((label) => (
                <li key={label}>
                    <Check className="size-4 shrink-0" />
                    {label}
                </li>
            ))}
        </ul>
    )
}

export function HomeFeatures() {
    const items = FEATURES_SECTION.items
    const [activeId, setActiveId] = React.useState<string>(items[0].id)
    const sectionRefs = React.useRef<Partial<Record<string, HTMLDivElement | null>>>({})

    const scrollToFeature = (id: string) => {
        sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" })
        setActiveId(id)
    }

    React.useEffect(() => {
        const sections = items.map((item) => sectionRefs.current[item.id]).filter((section): section is HTMLDivElement => section != null)

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
                const nextId = visible[0]?.target.id
                if (nextId) setActiveId(nextId.replace("feature-", ""))
            },
            { rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.35, 0.55, 0.75] },
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <section id="features" className="scroll-mt-24 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-4xl text-balance text-4xl font-medium tracking-tight">
                    <span className="text-foreground">{FEATURES_SECTION.title}</span> <br /> {FEATURES_SECTION.subtitle}
                </h2>
                <div className="mt-16 grid gap-6 md:mt-32 lg:grid-cols-[auto_1fr]">
                    <div className="sticky top-24 h-fit w-56 max-lg:hidden">
                        <div className="text-muted-foreground text-sm">Product</div>
                        <div className="-ml-4 mt-4 flex flex-col *:justify-start">
                            {items.map((item) => (
                                <Button
                                    key={item.id}
                                    type="button"
                                    variant="ghost"
                                    data-state={activeId === item.id ? "active" : undefined}
                                    onClick={() => scrollToFeature(item.id)}
                                    className="not-data-[state=active]:text-muted-foreground justify-start hover:bg-transparent"
                                >
                                    {item.previewLabel}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col gap-16 md:gap-32">
                        {items.map((item) => (
                            <FeatureBlock
                                key={item.id}
                                item={item}
                                setRef={(element) => {
                                    sectionRefs.current[item.id] = element
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

function FeatureBlock({ item, setRef }: { item: FeatureDetail; setRef: (element: HTMLDivElement | null) => void }) {
    return (
        <div ref={setRef} id={`feature-${item.id}`} className="grid scroll-mt-32 gap-6 sm:grid-cols-2 md:grid-cols-5 lg:gap-12">
            <div className="flex flex-col justify-between pb-4 md:col-span-2">
                <div className="md:pr-6 lg:pr-0">
                    <h3 className="text-muted-foreground mb-6 text-sm font-medium">
                        {item.number} — {item.previewLabel}
                    </h3>
                    <p className="text-muted-foreground text-balance text-lg font-medium">
                        <span className="text-foreground">{item.title}.</span> {item.description}
                    </p>
                </div>
                <FeatureList items={item.bullets} />
            </div>
            <div className={cn("border-border/50 bg-foreground/2 relative flex aspect-square rounded-3xl border p-3 md:col-span-3")}>
                <ScreenPreview kind={item.screen} className="m-auto w-full max-w-sm" />
            </div>
        </div>
    )
}
