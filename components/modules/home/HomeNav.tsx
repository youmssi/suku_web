"use client"

import * as React from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo, ModeToggle } from "@/components/global"
import { NAV_LINKS, HERO } from "./content"

export function HomeNav() {
    const [menuOpen, setMenuOpen] = React.useState(false)

    React.useEffect(() => {
        if (!menuOpen) return

        const mediaQuery = window.matchMedia("(max-width: 1023px)")
        const updateOverflow = () => {
            document.documentElement.classList.toggle("overflow-hidden", mediaQuery.matches)
        }

        updateOverflow()
        mediaQuery.addEventListener("change", updateOverflow)

        return () => {
            mediaQuery.removeEventListener("change", updateOverflow)
            document.documentElement.classList.remove("overflow-hidden")
        }
    }, [menuOpen])

    return (
        <header>
            <nav
                data-state={menuOpen ? "active" : undefined}
                className="bg-background/95 border-border/60 fixed top-0 z-50 w-full border-b backdrop-blur-sm max-lg:data-[state=active]:bottom-0"
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-4 lg:gap-0">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Logo />

                            <button
                                onClick={() => setMenuOpen((open) => !open)}
                                aria-label={menuOpen ? "Close menu" : "Open menu"}
                                className="relative z-20 block cursor-pointer after:absolute after:-inset-4 lg:hidden"
                            >
                                <div
                                    aria-hidden
                                    className={
                                        menuOpen
                                            ? "m-auto flex size-4.5 rotate-180 scale-0 flex-col items-center justify-center gap-[7px] opacity-0 duration-200"
                                            : "m-auto flex size-4.5 flex-col items-center justify-center gap-[7px] duration-200"
                                    }
                                >
                                    <span className="bg-foreground h-0.5 w-full rounded-full" />
                                    <span className="bg-foreground h-0.5 w-full rounded-full" />
                                </div>
                                <X
                                    className={
                                        menuOpen
                                            ? "absolute inset-0 m-auto size-5 rotate-0 scale-100 opacity-100 duration-200"
                                            : "absolute inset-0 m-auto size-5 -rotate-180 scale-0 opacity-0 duration-200"
                                    }
                                />
                            </button>

                            <div className="max-lg:hidden">
                                <ul className="flex gap-8 text-sm">
                                    {NAV_LINKS.map((item) => (
                                        <li key={item.name}>
                                            <Link
                                                href={item.href}
                                                className="text-muted-foreground hover:text-foreground block duration-150"
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div
                            className={
                                menuOpen
                                    ? "mb-6 flex w-full flex-wrap items-center justify-end gap-6 max-lg:space-y-8 lg:m-0 lg:flex lg:w-fit"
                                    : "mb-6 hidden w-full flex-wrap items-center justify-end gap-6 max-lg:space-y-8 lg:m-0 lg:flex lg:w-fit"
                            }
                        >
                            <div className="lg:hidden">
                                <ul>
                                    {NAV_LINKS.map((item) => (
                                        <li key={item.name}>
                                            <Link
                                                href={item.href}
                                                onClick={() => setMenuOpen(false)}
                                                className="text-foreground block py-3 text-2xl font-medium"
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col items-center gap-3 sm:flex-row md:w-fit">
                                <ModeToggle />
                                <Button asChild variant="outline" size="sm" className="w-full rounded-full sm:w-auto">
                                    <Link href="/login">Login</Link>
                                </Button>
                                <Button asChild size="sm" className="w-full rounded-full sm:w-auto">
                                    <Link href={HERO.primaryCta.href}>{HERO.primaryCta.label}</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
