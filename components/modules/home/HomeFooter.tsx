import Link from "next/link"
import { Facebook, Linkedin, MessageCircle, type LucideIcon } from "lucide-react"
import { Logo } from "@/components/global"
import { FOOTER_LINKS, SITE_TAGLINE, SOCIAL_ICON_LINKS } from "./content"

const SOCIAL_ICONS: Record<(typeof SOCIAL_ICON_LINKS)[number]["id"], LucideIcon> = {
    whatsapp: MessageCircle,
    linkedin: Linkedin,
    facebook: Facebook,
}

export function HomeFooter() {
    return (
        <footer>
            <div className="mx-auto max-w-7xl space-y-16 px-6 pb-6 pt-32">
                <div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:grid-cols-4 lg:grid-cols-6">
                    <div className="col-span-full lg:col-span-3">
                        <Logo wordmarkClassName="font-serif font-medium tracking-normal" />
                        <p className="text-muted-foreground mt-4 max-w-sm text-balance text-sm">{SITE_TAGLINE}</p>

                        <div className="mt-5 flex items-center gap-2">
                            {SOCIAL_ICON_LINKS.map((social) => {
                                const Icon = SOCIAL_ICONS[social.id]
                                return (
                                    <Link
                                        key={social.id}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="border-border/60 text-muted-foreground hover:border-primary/40 hover:text-primary flex size-9 items-center justify-center rounded-full border duration-150"
                                    >
                                        <Icon className="size-4" />
                                    </Link>
                                )
                            })}
                        </div>
                    </div>

                    {FOOTER_LINKS.map((group) => (
                        <div key={group.name}>
                            <span className="text-foreground text-sm">{group.name}</span>
                            <ul className="mt-4 list-inside space-y-4">
                                {group.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="hover:text-primary text-muted-foreground text-sm duration-150"
                                            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-24 grid gap-x-3 gap-y-2 border-t pt-6 sm:grid-cols-2">
                    <span className="text-muted-foreground block text-sm">&copy; {new Date().getFullYear()} Sukū. All rights reserved.</span>
                    <span className="text-muted-foreground block text-sm sm:text-right">Built for African universities.</span>
                </div>
            </div>
        </footer>
    )
}
