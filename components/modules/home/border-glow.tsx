"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"

interface BorderGlowProps {
    children?: ReactNode
    className?: string
    edgeSensitivity?: number
    glowColor?: string
    backgroundColor?: string
    borderRadius?: number
    glowRadius?: number
    glowIntensity?: number
    coneSpread?: number
    animated?: boolean
    colors?: string[]
    fillOpacity?: number
}

function parseHSL(hslStr: string): { h: number; s: number; l: number } {
    const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
    if (!match) return { h: 40, s: 80, l: 80 }
    return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) }
}

function buildBoxShadow(glowColor: string, intensity: number): string {
    const { h, s, l } = parseHSL(glowColor)
    const base = `${h}deg ${s}% ${l}%`
    const layers: [number, number, number, number, number, boolean][] = [
        [0, 0, 0, 1, 100, true],
        [0, 0, 1, 0, 60, true],
        [0, 0, 3, 0, 50, true],
        [0, 0, 6, 0, 40, true],
        [0, 0, 15, 0, 30, true],
        [0, 0, 25, 2, 20, true],
        [0, 0, 50, 2, 10, true],
        [0, 0, 1, 0, 60, false],
        [0, 0, 3, 0, 50, false],
        [0, 0, 6, 0, 40, false],
        [0, 0, 15, 0, 30, false],
        [0, 0, 25, 2, 20, false],
        [0, 0, 50, 2, 10, false],
    ]
    return layers
        .map(([x, y, blur, spread, alpha, inset]) => {
            const a = Math.min(alpha * intensity, 100)
            return `${inset ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px hsl(${base} / ${a}%)`
        })
        .join(", ")
}

const GRADIENT_POSITIONS = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"]
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1]

function buildMeshGradients(colors: string[]): string[] {
    const gradients: string[] = []
    for (let i = 0; i < 7; i++) {
        const c = colors[Math.min(COLOR_MAP[i], colors.length - 1)]
        gradients.push(`radial-gradient(at ${GRADIENT_POSITIONS[i]}, ${c} 0px, transparent 50%)`)
    }
    gradients.push(`linear-gradient(${colors[0]} 0 100%)`)
    return gradients
}

/**
 * Pointer-tracked glow border, no WebGL — a cursor-proximity radial glow rendered with
 * layered CSS masks/box-shadows. Only re-renders on pointer move while hovered, so the
 * idle cost is zero. Ported from React Bits' BorderGlow and re-themed to Suku's brand
 * red instead of the library's default purple/pink/blue mesh, so the accent reads as
 * part of the same palette as the rest of the page rather than a foreign hue.
 */
export function BorderGlow({
    children,
    className = "",
    edgeSensitivity = 30,
    glowColor = "358 100% 38%",
    backgroundColor = "var(--card)",
    borderRadius = 16,
    glowRadius = 32,
    glowIntensity = 0.8,
    coneSpread = 25,
    animated = false,
    colors = ["#c10007", "#ff6b61", "#7a0000"],
    fillOpacity = 0.5,
}: BorderGlowProps) {
    const cardRef = useRef<HTMLDivElement>(null)
    const [isHovered, setIsHovered] = useState(false)
    const [cursorAngle, setCursorAngle] = useState(45)
    const [edgeProximity, setEdgeProximity] = useState(0)
    const [sweepActive, setSweepActive] = useState(false)

    const getCenterOfElement = useCallback((el: HTMLElement) => {
        const { width, height } = el.getBoundingClientRect()
        return [width / 2, height / 2]
    }, [])

    const getEdgeProximity = useCallback(
        (el: HTMLElement, x: number, y: number) => {
            const [cx, cy] = getCenterOfElement(el)
            const dx = x - cx
            const dy = y - cy
            let kx = Infinity
            let ky = Infinity
            if (dx !== 0) kx = cx / Math.abs(dx)
            if (dy !== 0) ky = cy / Math.abs(dy)
            return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1)
        },
        [getCenterOfElement],
    )

    const getCursorAngle = useCallback(
        (el: HTMLElement, x: number, y: number) => {
            const [cx, cy] = getCenterOfElement(el)
            const dx = x - cx
            const dy = y - cy
            if (dx === 0 && dy === 0) return 0
            const radians = Math.atan2(dy, dx)
            let degrees = radians * (180 / Math.PI) + 90
            if (degrees < 0) degrees += 360
            return degrees
        },
        [getCenterOfElement],
    )

    const handlePointerMove = useCallback(
        (e: React.PointerEvent<HTMLDivElement>) => {
            const card = cardRef.current
            if (!card) return
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            setEdgeProximity(getEdgeProximity(card, x, y))
            setCursorAngle(getCursorAngle(card, x, y))
        },
        [getEdgeProximity, getCursorAngle],
    )

    useEffect(() => {
        if (!animated) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const t0 = performance.now() + 200
        let raf = 0
        const tick = (now: number) => {
            const elapsed = now - t0
            if (elapsed < 0) {
                raf = requestAnimationFrame(tick)
                return
            }
            const t = Math.min(elapsed / 4000, 1)
            setEdgeProximity(t < 0.15 ? t / 0.15 : t > 0.75 ? Math.max(0, (1 - t) / 0.25) : 1)
            setCursorAngle(110 + 355 * t)
            if (t < 1) raf = requestAnimationFrame(tick)
        }
        setSweepActive(true)
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [animated])

    const colorSensitivity = edgeSensitivity + 20
    const isVisible = isHovered || sweepActive
    const borderOpacity = isVisible ? Math.max(0, (edgeProximity * 100 - colorSensitivity) / (100 - colorSensitivity)) : 0
    const glowOpacity = isVisible ? Math.max(0, (edgeProximity * 100 - edgeSensitivity) / (100 - edgeSensitivity)) : 0

    const meshGradients = buildMeshGradients(colors)
    const borderBg = meshGradients.map((g) => `${g} border-box`)
    const angleDeg = `${cursorAngle.toFixed(3)}deg`

    return (
        <div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setIsHovered(true)}
            onPointerLeave={() => setIsHovered(false)}
            className={`relative grid isolate ${className}`}
            style={{
                background: backgroundColor,
                borderRadius: `${borderRadius}px`,
            }}
        >
            <div
                className="absolute inset-0 rounded-[inherit]"
                style={{
                    zIndex: 0,
                    border: "1px solid transparent",
                    background: [`linear-gradient(${backgroundColor} 0 100%) padding-box`, "linear-gradient(rgb(255 255 255 / 0%) 0% 100%) border-box", ...borderBg].join(
                        ", ",
                    ),
                    opacity: borderOpacity * fillOpacity,
                    maskImage: `conic-gradient(from ${angleDeg} at center, black ${coneSpread}%, transparent ${coneSpread + 15}%, transparent ${100 - coneSpread - 15}%, black ${100 - coneSpread}%)`,
                    WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black ${coneSpread}%, transparent ${coneSpread + 15}%, transparent ${100 - coneSpread - 15}%, black ${100 - coneSpread}%)`,
                    transition: isVisible ? "opacity 0.25s ease-out" : "opacity 0.75s ease-in-out",
                }}
            />

            <span
                className="pointer-events-none absolute rounded-[inherit]"
                style={{
                    zIndex: 1,
                    inset: `${-glowRadius}px`,
                    maskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
                    WebkitMaskImage: `conic-gradient(from ${angleDeg} at center, black 2.5%, transparent 10%, transparent 90%, black 97.5%)`,
                    opacity: glowOpacity,
                    mixBlendMode: "plus-lighter",
                    transition: isVisible ? "opacity 0.25s ease-out" : "opacity 0.75s ease-in-out",
                }}
            >
                <span
                    className="absolute rounded-[inherit]"
                    style={{
                        inset: `${glowRadius}px`,
                        boxShadow: buildBoxShadow(glowColor, glowIntensity),
                    }}
                />
            </span>

            <div className="relative z-10 flex flex-col overflow-auto">{children}</div>
        </div>
    )
}
