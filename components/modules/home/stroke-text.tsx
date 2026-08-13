"use client"

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { gsap } from "gsap"

interface StrokeTextBox {
    x: number
    y: number
    width: number
    height: number
}

interface StrokeTextProps {
    text: string
    strokeColor?: string
    fillColor?: string
    strokeWidth?: number
    drawDuration?: number
    fillDelay?: number
    stagger?: number
    fontSize?: number
    fontWeight?: number | string
    letterSpacing?: number
    className?: string
}

/**
 * Draws heading text as an animated SVG outline that fills in once visible — ported
 * from React Bits' StrokeText, trimmed to the mount/scroll-trigger path this page
 * needs (drops the hover/loop triggers and the ScrollTrigger dependency in favour of
 * a plain IntersectionObserver, since GSAP's ScrollTrigger plugin is unnecessary
 * weight for a one-shot reveal). Renders once and never re-animates.
 */
export function StrokeText({
    text,
    strokeColor = "var(--primary)",
    fillColor = "var(--foreground)",
    strokeWidth = 1.4,
    drawDuration = 1.4,
    fillDelay = 0.15,
    stagger = 0.04,
    fontSize = 64,
    fontWeight = 600,
    letterSpacing = -1,
    className = "",
}: StrokeTextProps) {
    const rootRef = useRef<HTMLSpanElement | null>(null)
    const strokeTextRef = useRef<SVGTextElement | null>(null)
    const [box, setBox] = useState<StrokeTextBox | null>(null)

    const characters = useMemo(() => Array.from(text), [text])
    const dash = Math.max(fontSize * 7, 200)

    const fontStyle = useMemo<CSSProperties>(
        () => ({ fontSize: `${fontSize}px`, fontWeight, letterSpacing: `${letterSpacing}px` }),
        [fontSize, fontWeight, letterSpacing],
    )

    useLayoutEffect(() => {
        const node = strokeTextRef.current
        if (!node) return

        const measure = () => {
            let bbox: DOMRect | undefined
            try {
                bbox = node.getBBox()
            } catch {
                return
            }
            if (!bbox || !bbox.width) return
            const pad = Math.max(strokeWidth, fontSize * 0.1)
            setBox({ x: bbox.x - pad, y: bbox.y - pad, width: bbox.width + pad * 2, height: bbox.height + pad * 2 })
        }

        measure()
        document.fonts?.ready?.then(measure).catch(() => {})
    }, [characters, fontSize, fontWeight, letterSpacing, strokeWidth])

    useEffect(() => {
        const root = rootRef.current
        if (!root || !box) return

        const strokes = root.querySelectorAll("[data-stroke-char]")
        const fills = root.querySelectorAll("[data-fill-char]")
        if (!strokes.length) return

        const fillDuration = Math.max(0.4, drawDuration * 0.5)

        const setStart = () => {
            gsap.set(strokes, { strokeDasharray: dash, strokeDashoffset: dash })
            gsap.set(fills, { opacity: 0 })
        }
        const setEnd = () => {
            gsap.set(strokes, { strokeDasharray: dash, strokeDashoffset: 0 })
            gsap.set(fills, { opacity: 1 })
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setEnd()
            return
        }

        setStart()
        const play = () => {
            const tl = gsap.timeline({ defaults: { overwrite: "auto" } })
            tl.to(strokes, { strokeDashoffset: 0, duration: drawDuration, ease: "power2.out", stagger }, 0)
            tl.to(fills, { opacity: 1, duration: fillDuration, ease: "power2.out", stagger }, drawDuration + fillDelay)
        }

        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    play()
                    io.disconnect()
                }
            },
            { threshold: 0.4 },
        )
        io.observe(root)

        return () => {
            io.disconnect()
            gsap.killTweensOf([...strokes, ...fills])
        }
    }, [box, dash, drawDuration, fillDelay, stagger])

    const viewBox = box ? `${box.x} ${box.y} ${box.width} ${box.height}` : `0 ${-fontSize} 600 ${fontSize * 1.3}`

    return (
        <span ref={rootRef} aria-hidden className={`block w-full leading-none ${className}`.trim()}>
            <svg className="block w-full" style={{ height: `${Math.round(fontSize * 1.3)}px` }} viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
                <text ref={strokeTextRef} x="0" y="0" fill="none" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" style={fontStyle}>
                    {characters.map((char, index) => (
                        <tspan data-stroke-char key={`s-${index}`}>
                            {char}
                        </tspan>
                    ))}
                </text>
                <text x="0" y="0" fill={fillColor} stroke="none" style={fontStyle}>
                    {characters.map((char, index) => (
                        <tspan data-fill-char key={`f-${index}`}>
                            {char}
                        </tspan>
                    ))}
                </text>
            </svg>
        </span>
    )
}
