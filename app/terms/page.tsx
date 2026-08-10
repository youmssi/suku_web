import type { Metadata } from "next"
import Link from "next/link"
import { Logo } from "@/components/global"

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "The terms governing use of the Sukū academic records and grade management platform.",
    alternates: { canonical: "/terms" },
}

export default function TermsPage() {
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
                    <span className="text-foreground">Terms of Service</span>
                </nav>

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
