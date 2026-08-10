import { cn } from "@/lib/utils"

type ScreenKind = "grades" | "gpa" | "transcript" | "structure"

interface ScreenPreviewProps {
    kind: ScreenKind
    className?: string
}

/**
 * Placeholder product mockup used until real Sukū screenshots are available. Renders
 * an abstract, on-brand approximation of each surface (grade table, GPA card,
 * transcript PDF, academic structure) inside a browser-chrome frame so the layout
 * reads as a product preview rather than empty space. Swap for real screenshots by
 * replacing the body of each `case` below with an <Image /> once assets exist.
 */
export function ScreenPreview({ kind, className }: ScreenPreviewProps) {
    return (
        <div
            className={cn(
                "ring-foreground/6.5 bg-card relative overflow-hidden rounded-2xl shadow-xl shadow-black/10 ring",
                className,
            )}
        >
            <div className="border-border/60 flex items-center gap-1.5 border-b px-4 py-3">
                <span className="size-2.5 rounded-full bg-red-400/70" />
                <span className="size-2.5 rounded-full bg-amber-400/70" />
                <span className="size-2.5 rounded-full bg-emerald-400/70" />
                <span className="text-muted-foreground ml-3 text-xs">app.suku.mrvin100.de</span>
            </div>
            <div className="p-5">
                <ScreenBody kind={kind} />
            </div>
        </div>
    )
}

function ScreenBody({ kind }: { kind: ScreenKind }) {
    switch (kind) {
        case "grades":
            return (
                <div className="space-y-2">
                    <div className="text-muted-foreground grid grid-cols-5 gap-2 text-[10px] font-medium uppercase tracking-wide">
                        <span className="col-span-2">Student</span>
                        <span>Devoir</span>
                        <span>Test</span>
                        <span>Examen</span>
                    </div>
                    {Array.from({ length: 5 }).map((_, row) => (
                        <div
                            key={row}
                            className="border-border/60 grid grid-cols-5 items-center gap-2 rounded-lg border p-2"
                        >
                            <div className="bg-muted col-span-2 h-3 rounded-full" style={{ width: `${70 - row * 6}%` }} />
                            <div className="bg-primary/15 text-primary rounded px-2 py-0.5 text-center text-[10px] font-semibold">
                                {14 + row}
                            </div>
                            <div className="bg-primary/15 text-primary rounded px-2 py-0.5 text-center text-[10px] font-semibold">
                                {12 + row}
                            </div>
                            <div className="bg-primary/15 text-primary rounded px-2 py-0.5 text-center text-[10px] font-semibold">
                                {15 + row}
                            </div>
                        </div>
                    ))}
                </div>
            )
        case "gpa":
            return (
                <div className="space-y-4">
                    <div className="flex items-end justify-between">
                        <div>
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wide">General GPA</div>
                            <div className="text-foreground text-3xl font-semibold tracking-tight">15.42</div>
                        </div>
                        <div className="bg-primary text-primary-foreground rounded-full px-3 py-1 text-xs font-medium">
                            Bien
                        </div>
                    </div>
                    <div className="space-y-2">
                        {[
                            { label: "Excellent", value: 92 },
                            { label: "Très Bien", value: 74 },
                            { label: "Bien", value: 58 },
                            { label: "Assez Bien", value: 34 },
                        ].map((row) => (
                            <div key={row.label} className="space-y-1">
                                <div className="text-muted-foreground flex justify-between text-[10px]">
                                    <span>{row.label}</span>
                                    <span>{row.value}%</span>
                                </div>
                                <div className="bg-muted h-1.5 w-full rounded-full">
                                    <div
                                        className="bg-primary h-1.5 rounded-full"
                                        style={{ width: `${row.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )
        case "transcript":
            return (
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="bg-primary/15 text-primary flex size-8 items-center justify-center rounded-lg text-xs font-bold">
                            S
                        </div>
                        <div className="text-muted-foreground text-right text-[9px] leading-tight">
                            <div>Université de Yaoundé I</div>
                            <div>Relevé de Notes Officiel</div>
                        </div>
                    </div>
                    <div className="border-border/60 space-y-1.5 rounded-lg border p-3">
                        {Array.from({ length: 4 }).map((_, row) => (
                            <div key={row} className="grid grid-cols-4 items-center gap-2">
                                <div className="bg-muted col-span-2 h-2 rounded-full" style={{ width: `${85 - row * 8}%` }} />
                                <div className="bg-muted h-2 rounded-full" />
                                <div className="bg-primary/20 h-2 rounded-full" />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                        <span className="text-muted-foreground">Moyenne Générale</span>
                        <span className="text-foreground font-semibold">14.85 — Bien</span>
                    </div>
                </div>
            )
        case "structure":
            return (
                <div className="grid grid-cols-2 gap-2">
                    {["Semestre 1", "Semestre 2", "Semestre 3", "Semestre 4"].map((sem, i) => (
                        <div
                            key={sem}
                            className={cn(
                                "border-border/60 space-y-2 rounded-lg border p-3",
                                i === 0 && "border-primary/40 bg-primary/5",
                            )}
                        >
                            <div className="text-foreground text-[11px] font-medium">{sem}</div>
                            <div className="bg-muted h-1.5 w-3/4 rounded-full" />
                            <div className="bg-muted h-1.5 w-1/2 rounded-full" />
                        </div>
                    ))}
                </div>
            )
    }
}
