import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PRICING_SECTION } from "./content"

export function HomePricing() {
    return (
        <section id="pricing" className="scroll-mt-24 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <div className="max-w-md space-y-6">
                    <h2 className="text-muted-foreground text-balance text-4xl font-medium tracking-tight lg:text-5xl">
                        <span className="text-foreground">{PRICING_SECTION.title}</span> <br /> {PRICING_SECTION.titleAccent}
                    </h2>
                </div>

                <div className="mt-12 grid gap-6 border *:p-8 max-lg:mx-auto max-lg:max-w-sm lg:mt-20 lg:grid-cols-3">
                    {PRICING_SECTION.tiers.map((tier, index) => (
                        <div
                            key={tier.id}
                            className={cn(
                                "relative flex flex-col gap-8",
                                index === 0 && "max-lg:border-b lg:border-r",
                                index === 1 && "bg-card shadow-xl max-lg:border-y lg:border-x",
                                index === 2 && "max-lg:border-t lg:border-l",
                            )}
                        >
                            {tier.highlightLabel ? (
                                <div className="bg-primary/15 text-primary inset-ring-foreground/10 absolute right-0 top-0 w-fit -translate-y-px translate-x-px rounded-bl px-3 py-1 text-xs font-medium inset-ring">
                                    {tier.highlightLabel}
                                </div>
                            ) : null}

                            <div>
                                <p className="text-lg font-medium">{tier.name}</p>
                                <p className="text-muted-foreground text-lg font-medium">{tier.tagline}</p>

                                <div className="my-8 block text-4xl font-medium tracking-tight">
                                    {tier.yearlyPrice}
                                    {tier.yearlyPrice !== "Custom" ? <span className="text-muted-foreground text-lg">/yr</span> : null}
                                </div>

                                <Button asChild variant={tier.highlighted ? "default" : "outline"} className="shadow-black/10 w-full rounded-full shadow-sm">
                                    <Link href={tier.cta.href}>{tier.cta.label}</Link>
                                </Button>
                            </div>

                            <ul className="text-muted-foreground list-outside space-y-3">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <Check className="text-muted-foreground size-3 shrink-0" />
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
