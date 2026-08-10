import Link from "next/link"
import { Logo } from "@/components/global"
import { FOOTER_LINKS, SITE_TAGLINE } from "./content"

export function HomeFooter() {
    return (
        <footer className="border-border/60 border-t">
            <div className="mx-auto max-w-7xl space-y-16 px-6 pb-6 pt-16">
                <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:grid-cols-4 lg:grid-cols-6">
                    <div className="col-span-full lg:col-span-3">
                        <Logo />
                        <p className="text-muted-foreground mt-4 max-w-sm text-sm text-balance">{SITE_TAGLINE}</p>
                    </div>

                    {FOOTER_LINKS.map((group) => (
                        <div key={group.name}>
                            <span className="text-foreground text-sm font-medium">{group.name}</span>
                            <ul className="mt-4 space-y-3">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-primary text-muted-foreground text-sm duration-150"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-border/60 flex flex-col gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-muted-foreground">
                        &copy; {new Date().getFullYear()} Sukū. All rights reserved.
                    </span>
                    <span className="text-muted-foreground">Built for African universities.</span>
                </div>
            </div>
        </footer>
    )
}
