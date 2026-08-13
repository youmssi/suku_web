import { GraduationCap } from "lucide-react"
import { TESTIMONIALS_SECTION } from "./content"

export function HomeTestimonials() {
    const [registrar, teacher] = TESTIMONIALS_SECTION.items

    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto max-w-7xl space-y-8 px-6 md:space-y-16">
                <div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
                    <h2 className="text-balance text-4xl font-medium tracking-tight lg:text-5xl">{TESTIMONIALS_SECTION.title}</h2>
                </div>

                <div className="grid gap-3 lg:grid-cols-5">
                    <div className="after:border-foreground/10 bg-muted/60 relative overflow-hidden rounded-xl p-8 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border lg:col-span-3 lg:row-span-2">
                        <div className="min-h-100 relative flex flex-col justify-between">
                            <p className="text-foreground max-w-lg text-balance text-3xl">{registrar.quote}</p>

                            <div className="grid grid-cols-[auto_1fr] items-center gap-4">
                                <GraduationCap className="text-foreground/70 size-10" />
                                <div className="border-foreground/10 border-l pl-4">
                                    <p className="text-foreground text-sm font-medium">{registrar.name}</p>
                                    <span className="text-foreground/65 block text-sm">{registrar.role}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="inset-ring-foreground/10 bg-primary min-h-100 relative grid gap-8 overflow-hidden rounded-xl p-8 inset-ring lg:col-span-2 lg:row-span-2 lg:grid-rows-subgrid">
                        <p className="text-primary-foreground max-w-lg text-balance text-3xl">{teacher.quote}</p>

                        <div className="relative grid grid-cols-[auto_1fr] items-center gap-4 self-end">
                            <GraduationCap className="text-primary-foreground/70 size-10" />
                            <div className="border-primary-foreground/20 border-l pl-4">
                                <p className="text-primary-foreground text-sm font-medium">{teacher.name}</p>
                                <span className="text-primary-foreground/65 block text-sm">{teacher.role}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
