import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
    className?: string
    wordmarkClassName?: string
}

/**
 * The mark is a single stroke that turns a checkmark into a pen's lift-off, ending in
 * a short bar that quotes the macron over the "u" in Sukū — the icon and the wordmark
 * share a letterform instead of just sitting next to each other. Renders in
 * `currentColor` so it inherits primary-foreground from the badge, and — since the
 * badge itself is `bg-primary` — the color automatically follows whichever token
 * scope it's rendered in (dashboard's palette, or the landing page's terracotta).
 */
export function Logo({ className, wordmarkClassName }: LogoProps) {
    return (
        <Link href="/" aria-label="Sukū home" className={cn("flex items-center gap-2", className)}>
            <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg">
                <svg viewBox="0 0 120 120" fill="none" className="size-4.5" aria-hidden>
                    <path
                        d="M27,57 C33,66 42,77 49,74 C58,71 65,53 73,37 C79,25 84,17 91,11"
                        stroke="currentColor"
                        strokeWidth="13"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <rect x="83" y="6" width="19" height="7" rx="3.5" fill="currentColor" transform="rotate(-32 92.5 9.5)" />
                </svg>
            </span>
            <span className={cn("text-foreground text-xl font-semibold tracking-tight", wordmarkClassName)}>Sukū</span>
        </Link>
    )
}
