import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Logo, ThemeToggleFab } from "@/components/global"
import { DEMO_EMAIL } from "@/components/modules/home"

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "The terms governing use of the Sukū academic records and grade management platform.",
    alternates: { canonical: "/terms" },
}

const interSans = Inter({ subsets: ["latin"], variable: "--font-landing-sans" })

export default function TermsPage() {
    return (
        <div className={`theme-landing ${interSans.variable} bg-background text-foreground flex min-h-screen flex-col font-sans`}>
            <header className="bg-background/95 border-border/60 fixed top-0 z-20 w-full border-b backdrop-blur-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                    <Logo wordmarkClassName="font-serif font-medium tracking-normal" />
                    <Link href="/" className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm duration-150">
                        <ArrowLeft className="size-4" />
                        Back to Sukū
                    </Link>
                </div>
            </header>

            <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-16 pt-32">
                <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Terms of Service</h1>
                <p className="text-muted-foreground mt-4 text-sm">Last updated: {new Date().getFullYear()}</p>

                <div className="text-muted-foreground mt-8 space-y-6 text-sm leading-relaxed">
                    <p>
                        These terms govern an institution&apos;s use of Sukū under a Pilot, Institution, or Enterprise plan.
                        By provisioning an account, the institution agrees to use Sukū to manage genuine academic records
                        and to keep its staff accounts (teachers, administrators, deans) restricted to authorized
                        personnel.
                    </p>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">Service plans</h2>
                        <p className="mt-2">
                            Pilot, Institution, and Enterprise plans differ in student volume, faculty count, and support
                            level, as described on the pricing page. Enterprise terms (white-labeling, on-premise
                            deployment, dedicated support) are agreed individually per institution.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">Record integrity</h2>
                        <p className="mt-2">
                            Every grade entry, modification, and transcript generation is logged and attributed to the
                            authenticated user who performed it. Institutions are responsible for the accuracy of the
                            academic data their staff enters.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">Contact</h2>
                        <p className="mt-2">
                            Questions about these terms can be sent to{" "}
                            <a href={`mailto:${DEMO_EMAIL}`} className="text-primary hover:underline">
                                {DEMO_EMAIL}
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </main>

            <ThemeToggleFab />
        </div>
    )
}
