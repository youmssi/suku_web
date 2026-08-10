"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { FEATURES_SECTION } from "./content"
import { ScreenPreview } from "./screen-preview"

export function HomeFeatures() {
    const [activeId, setActiveId] = React.useState(FEATURES_SECTION.items[0].id)
    const active = FEATURES_SECTION.items.find((item) => item.id === activeId) ?? FEATURES_SECTION.items[0]

    return (
        <section id="features" className="scroll-mt-24 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-3xl text-balance text-3xl font-medium tracking-tight md:text-4xl">
                    <span className="text-foreground">{FEATURES_SECTION.title}</span>
                </h2>
                <p className="text-muted-foreground mt-3 max-w-2xl text-balance">{FEATURES_SECTION.subtitle}</p>

                <div className="mt-12 grid gap-8 lg:grid-cols-[22rem_1fr] lg:gap-12">
                    <div className="flex flex-col gap-3">
                        {FEATURES_SECTION.items.map((item) => (
                            <button
                                key={item.id}
                                id={`feature-${item.id}`}
                                type="button"
                                onClick={() => setActiveId(item.id)}
                                data-state={item.id === activeId ? "active" : undefined}
                                className={cn(
                                    "scroll-mt-24 rounded-xl border p-4 text-left transition-colors",
                                    item.id === activeId
                                        ? "border-primary/40 bg-primary/5"
                                        : "border-border/60 hover:bg-muted/50",
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={cn(
                                            "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                                            item.id === activeId
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground",
                                        )}
                                    >
                                        {item.number}
                                    </span>
                                    <span className="text-foreground text-sm font-medium">{item.title}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="border-border/60 bg-foreground/2 rounded-2xl border p-6 md:p-8">
                        <div className="grid gap-8 md:grid-cols-2 md:items-center">
                            <div>
                                <h3 className="text-foreground text-2xl font-medium tracking-tight">{active.title}</h3>
                                <p className="text-muted-foreground mt-3 text-balance">{active.description}</p>

                                <ul className="text-muted-foreground mt-6 space-y-3">
                                    {active.bullets.map((bullet) => (
                                        <li key={bullet} className="flex items-start gap-2.5 text-sm">
                                            <Check className="text-primary mt-0.5 size-4 shrink-0" />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <p className="text-muted-foreground mb-2 text-xs font-medium uppercase tracking-wide">
                                    {active.previewLabel}
                                </p>
                                <ScreenPreview kind={active.screen} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
