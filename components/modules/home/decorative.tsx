import { cn } from "@/lib/utils"

/**
 * Static SVG dot-grid, no JS/WebGL — mirrors the grid pattern already used in
 * opengraph-image.tsx so the social-share image and the live page share one visual
 * language. Considered ogl/three-based backgrounds (SlicedWaves, PixelBlast) for this
 * spot but skipped them: both pull in a WebGL renderer + animation loop for a purely
 * decorative element, which works against the same Core Web Vitals budget the SEO
 * pass is trying to protect. This costs nothing beyond one inline SVG node.
 */
export function GridPattern({ className }: { className?: string }) {
    return (
        <svg
            aria-hidden
            className={cn("text-foreground pointer-events-none absolute inset-0 z-0 size-full opacity-[0.07]", className)}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <pattern id="suku-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#suku-grid)" />
        </svg>
    )
}

/**
 * Soft blurred radial-gradient blob, pure CSS (no canvas/WebGL). Same technique as
 * the hero's background panel, extracted so other sparse sections can reuse it.
 */
export function GlowOrb({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={cn(
                "from-primary/20 via-secondary/30 pointer-events-none absolute z-0 size-full rounded-full bg-gradient-to-br to-transparent blur-3xl",
                className,
            )}
        />
    )
}
