import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Logo, ThemeToggleFab } from "@/components/global"
import { DEMO_EMAIL } from "@/components/modules/home"

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Sukū collects, stores, and protects academic records and personal data.",
    alternates: { canonical: "/privacy" },
}

const interSans = Inter({ subsets: ["latin"], variable: "--font-landing-sans" })

export default function PrivacyPage() {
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
                <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Privacy Policy</h1>
                <p className="text-muted-foreground mt-4 text-sm">Last updated: {new Date().getFullYear()}</p>

                <div className="text-muted-foreground mt-8 space-y-6 text-sm leading-relaxed">
                    <p>
                        Sukū processes academic records (grades, transcripts, and the personal data needed to produce them,
                        such as names, student IDs, and course enrollments) on behalf of the universities and faculties
                        that deploy it. Each institution remains the data controller for its own records; Sukū acts as a
                        data processor.
                    </p>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">What we collect</h2>
                        <p className="mt-2">
                            Account information (name, email, role), academic records entered by teachers and administrators,
                            and audit metadata (who changed a grade, and when) required to keep transcripts
                            tamper-resistant.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">Data residency</h2>
                        <p className="mt-2">
                            Sukū supports SaaS, on-premise, and hybrid deployment models so an institution can choose where
                            its academic records physically live, in line with its own data-residency policy.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-foreground text-lg font-medium">Contact</h2>
                        <p className="mt-2">
                            Questions about this policy or a specific institution&apos;s data can be sent to{" "}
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
