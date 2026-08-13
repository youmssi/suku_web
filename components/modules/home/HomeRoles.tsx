import { Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { ROLES_SECTION } from "./content"

export function HomeRoles() {
    return (
        <section id="roles" className="bg-primary/[0.025] scroll-mt-24 py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-muted-foreground max-w-3xl text-balance text-4xl font-medium tracking-tight">
                    <span className="text-foreground">{ROLES_SECTION.title}</span>
                </h2>
                <p className="text-muted-foreground mt-3 max-w-2xl text-balance text-lg">{ROLES_SECTION.subtitle}</p>

                <div className="mt-12 grid gap-6 md:grid-cols-2">
                    {ROLES_SECTION.roles.map((role) => (
                        <Card key={role.id} className="border-border/60 gap-4 p-6 shadow-none">
                            <div>
                                <p className="text-primary text-xs font-semibold uppercase tracking-wide">For the {role.role}</p>
                                <p className="text-muted-foreground mt-2 text-balance text-sm">{role.description}</p>
                            </div>
                            <ul className="text-muted-foreground space-y-2.5">
                                {role.bullets.map((bullet) => (
                                    <li key={bullet} className="flex items-start gap-2.5 text-sm">
                                        <Check className="text-primary mt-0.5 size-4 shrink-0" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
