import type { Metadata } from "next"
import Link from "next/link"
import { Logo } from "@/components/global"

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How Sukū collects, stores, and protects academic records and personal data.",
    alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
    return (
        <div className="bg-background flex min-h-screen flex-col">
            <header className="border-border/60 border-b px-6 py-4">
                <Logo />
            </header>

            <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
                <nav aria-label="Breadcrumb" className="text-muted-foreground mb-8 text-sm">
                    <Link href="/" className="hover:text-foreground">
                        Home
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-foreground">Privacy Policy</span>
                </nav>

                <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">Privacy Policy</h1>
                <p className="text-muted-foreground mt-4 text-sm">Last updated: {new Date().getFullYear()}</p>

                <div className="text-muted-foreground mt-8 space-y-6 text-sm leading-relaxed">
                    <p>
                        Sukū processes academic records — grades, transcripts, and the personal data needed to produce them
                        (names, student IDs, course enrollments) — on behalf of the universities and faculties that deploy
                        it. Each institution remains the data controller for its own records; Sukū acts as a data
                        processor.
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
                            <a href="mailto:demo@suku.mrvin100.de" className="text-primary hover:underline">
                                demo@suku.mrvin100.de
                            </a>
                            .
                        </p>
                    </section>
                </div>
            </main>
        </div>
    )
}
