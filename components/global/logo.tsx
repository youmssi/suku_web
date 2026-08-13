import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
    className?: string
    wordmarkClassName?: string
}

export function Logo({ className, wordmarkClassName }: LogoProps) {
    return (
        <Link href="/" aria-label="Sukū home" className={cn("flex items-center gap-2", className)}>
            <span className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-lg text-sm font-bold">
                S
            </span>
            <span className={cn("text-foreground text-xl font-semibold tracking-tight", wordmarkClassName)}>Sukū</span>
        </Link>
    )
}