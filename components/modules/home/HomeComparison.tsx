"use client"

import * as React from "react"
import { Check, ChevronsLeftRight } from "lucide-react"
import { COMPARISON_SECTION } from "./content"

export function HomeComparison() {
    const [value, setValue] = React.useState(50)
    const containerRef = React.useRef<HTMLDivElement>(null)
    const draggingRef = React.useRef(false)

    const updateFromClientX = React.useCallback((clientX: number) => {
        const el = containerRef.current
        if (!el) return
        const rect = el.getBoundingClientRect()
        const ratio = ((clientX - rect.left) / rect.width) * 100
        setValue(Math.min(90, Math.max(10, ratio)))
    }, [])

    React.useEffect(() => {
        const onMove = (event: PointerEvent) => {
            if (!draggingRef.current) return
            updateFromClientX(event.clientX)
        }
        const onUp = () => {
            draggingRef.current = false
        }
        window.addEventListener("pointermove", onMove)
        window.addEventListener("pointerup", onUp)
        return () => {
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerup", onUp)
        }
    }, [updateFromClientX])

    return (
        <section className="border-border/60 border-t py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="text-balance text-3xl font-medium tracking-tight md:text-4xl">{COMPARISON_SECTION.title}</h2>
                <p className="text-muted-foreground mt-3 max-w-2xl text-balance">{COMPARISON_SECTION.subtitle}</p>

                <div
                    ref={containerRef}
                    className="border-border/60 relative mt-12 flex overflow-hidden rounded-2xl border select-none max-md:flex-col"
                >
                    <div
                        className="bg-muted/40 min-w-0 p-6 md:p-8"
                        style={{ flexBasis: `${value}%` }}
                    >
                        <p className="text-muted-foreground mb-4 text-xs font-semibold uppercase tracking-wide">
                            {COMPARISON_SECTION.before.label}
                        </p>
                        <ul className="text-muted-foreground space-y-3 text-sm">
                            {COMPARISON_SECTION.before.points.map((point) => (
                                <li key={point} className="leading-relaxed">
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div
                        onPointerDown={(event) => {
                            draggingRef.current = true
                            updateFromClientX(event.clientX)
                        }}
                        className="bg-border hover:bg-primary active:bg-primary relative z-10 flex h-1 w-full shrink-0 cursor-ns-resize items-center justify-center md:h-auto md:w-1 md:cursor-ew-resize"
                    >
                        <span className="bg-primary text-primary-foreground ring-background absolute flex size-8 items-center justify-center rounded-full shadow-lg ring-4">
                            <ChevronsLeftRight className="size-4" />
                        </span>
                    </div>

                    <div className="bg-primary/5 min-w-0 flex-1 p-6 md:p-8">
                        <p className="text-primary mb-4 text-xs font-semibold uppercase tracking-wide">
                            {COMPARISON_SECTION.after.label}
                        </p>
                        <ul className="text-foreground space-y-3 text-sm">
                            {COMPARISON_SECTION.after.points.map((point) => (
                                <li key={point} className="flex items-start gap-2 leading-relaxed">
                                    <Check className="text-primary mt-0.5 size-4 shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-6">
                    <input
                        type="range"
                        min={10}
                        max={90}
                        value={value}
                        onChange={(event) => setValue(Number(event.target.value))}
                        aria-label="Compare the Excel and paper workflow against Sukū"
                        className="accent-primary w-full"
                    />
                </div>
                <p className="text-muted-foreground mt-2 text-center text-sm">{COMPARISON_SECTION.caption}</p>
            </div>
        </section>
    )
}
