import { LOGO_CLOUD_SECTION } from "./content"

export function HomeLogoCloud() {
    return (
        <section className="bg-background py-16">
            <p className="text-muted-foreground mb-8 text-center text-sm">{LOGO_CLOUD_SECTION.label}</p>
            <div className="relative mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-8 md:gap-x-16">
                {LOGO_CLOUD_SECTION.items.map((item) => (
                    <span key={item} className="text-muted-foreground/70 text-lg font-medium tracking-tight">
                        {item}
                    </span>
                ))}
            </div>
        </section>
    )
}
