"use client"

import * as React from "react"
import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { PRICING_SECTION } from "./content"

export function HomePricing() {
    const [monthly, setMonthly] = React.useState(false)

    return (
        <section id="pricing" className="border-border/60 scroll-mt-24 border-t py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-2xl space-y-4">
                    <h2 className="text-balance text-3xl font-medium tracking-tight md:text-4xl">{PRICING_SECTION.title}</h2>
                    <p className="text-muted-foreground text-balance text-lg">{PRICING_SECTION.subtitle}</p>
                </div>

                <div className="mt-8 flex items-center gap-3">
                    <span className={cn("text-sm", !monthly ? "text-foreground font-medium" : "text-muted-foreground")}>
                        {PRICING_SECTION.toggle.yearly}
                    </span>
                    <Switch checked={monthly} onCheckedChange={setMonthly} aria-label="Toggle monthly pricing" />
                    <span className={cn("text-sm", monthly ? "text-foreground font-medium" : "text-muted-foreground")}>
                        {PRICING_SECTION.toggle.monthly}
                    </span>
                </div>

                <div className="border-border/60 mt-10 grid overflow-hidden rounded-2xl border max-lg:mx-auto max-lg:max-w-sm lg:grid-cols-3">
                    {PRICING_SECTION.tiers.map((tier, index) => (
                        <div
                            key={tier.id}
                            className={cn(
                                "relative flex flex-col gap-8 p-8",
                                index !== PRICING_SECTION.tiers.length - 1 && "border-border/60 max-lg:border-b lg:border-r",
                                tier.highlighted && "bg-primary/5",
                            )}
                        >
                            {tier.highlightLabel ? (
                                <div className="bg-primary text-primary-foreground absolute right-0 top-0 rounded-bl-lg px-3 py-1 text-xs font-medium">
                                    {tier.highlightLabel}
                                </div>
                            ) : null}

                            <div>
                                <p className="text-lg font-medium">{tier.name}</p>

                                <div className="my-6 block text-4xl font-medium tracking-tight">
                                    {tier.yearlyValue == null
                                        ? tier.yearlyPrice
                                        : monthly
                                          ? `€${Math.round(tier.yearlyValue / 12)}`
                                          : tier.yearlyPrice}
                                    {tier.yearlyValue != null ? (
                                        <span className="text-muted-foreground text-lg">{monthly ? "/mo" : "/yr"}</span>
                                    ) : null}
                                </div>
                                {tier.yearlyValue != null && monthly ? (
                                    <p className="text-muted-foreground -mt-4 mb-4 text-xs">{PRICING_SECTION.monthlyNote}</p>
                                ) : null}

                                <Button
                                    asChild
                                    variant={tier.highlighted ? "default" : "outline"}
                                    className="w-full rounded-full"
                                >
                                    <Link href={tier.cta.href}>{tier.cta.label}</Link>
                                </Button>
                            </div>

                            <ul className="text-muted-foreground space-y-3">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2.5 text-sm">
                                        <Check className="text-primary size-3.5 shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
