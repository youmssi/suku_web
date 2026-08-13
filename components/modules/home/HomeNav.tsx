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
                className="bg-background fixed top-0 z-20 w-full max-lg:data-[state=active]:bottom-0"
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-5 lg:gap-0">
                        <div className="flex w-full items-center justify-between gap-12 lg:w-auto">
                            <Logo />

                            <button
                                onClick={() => setMenuOpen((open) => !open)}
                                aria-label={menuOpen ? "Close Menu" : "Open Menu"}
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
                                            ? "absolute inset-0 m-auto size-6 translate-x-[-3px] rotate-0 scale-100 opacity-100 duration-200"
                                            : "absolute inset-0 m-auto size-6 translate-x-[-3px] -rotate-180 scale-0 opacity-0 duration-200"
                                    }
                                />
                            </button>

                            <div className="max-lg:hidden">
                                <ul className="flex gap-8 text-sm">
                                    {NAV_LINKS.map((item) => (
                                        <li key={item.name}>
                                            <Link href={item.href} className="text-muted-foreground hover:text-accent-foreground block duration-150">
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div
                            className={
                                menuOpen
                                    ? "mb-6 flex w-full flex-wrap items-center justify-end max-lg:space-y-8 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6"
                                    : "mb-6 hidden w-full flex-wrap items-center justify-end max-lg:space-y-8 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6"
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
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex w-full flex-col items-center gap-3 sm:w-fit sm:flex-row sm:gap-1 sm:space-y-0 md:w-fit">
                                <ModeToggle variant="ghost" className="rounded-full" />
                                <div className="bg-border mx-1 hidden h-5 w-px sm:block" />
                                <div className="flex w-full flex-col items-center gap-3 sm:w-fit sm:flex-row sm:gap-3">
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="shadow-black/10 ring-foreground/10 w-full rounded-full shadow-sm ring-1 sm:w-auto"
                                    >
                                        <Link href="/login">
                                            <span>Login</span>
                                        </Link>
                                    </Button>
                                    <Button asChild size="sm" className="shadow-black/10 w-full rounded-full shadow-sm sm:w-auto">
                                        <Link href={HERO.primaryCta.href}>
                                            <span>{HERO.primaryCta.label}</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
