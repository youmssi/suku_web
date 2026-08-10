/**
 * Centralized copy for the public landing page. Keeping every section's text in one
 * typed module keeps the JSON-LD structured data (see json-ld.tsx) and the rendered
 * page from drifting apart, and makes the eventual French/English split a smaller
 * change than hunting strings across a dozen component files.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suku.mrvin100.de"
export const DEMO_EMAIL = "demo@suku.mrvin100.de"
export const DEMO_MAILTO = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent("Book a Sukū demo")}`

export const SITE_NAME = "Sukū"
export const SITE_TAGLINE = "Academic Records & Grade Management"

export const NAV_LINKS = [
    { name: "Features", href: "#features" },
    { name: "Roles", href: "#roles" },
    { name: "Pricing", href: "#pricing" },
    { name: "Security", href: "#deployment" },
] as const

export const TRUST_BADGES = [
    "Tamper-Resistant Records",
    "Signed Transcripts",
    "Audit Trail",
    "Data Sovereignty",
    "GDPR Aware",
] as const

export const HERO = {
    eyebrow: SITE_TAGLINE,
    title: "Transcripts in seconds. Grades validated, signed, locked.",
    subtitle:
        "From teacher grade entry to admin validation to student-side PDF transcript download — every step audited, every record tamper-resistant. Built-in French honors system, batch Excel/ZIP export.",
    primaryCta: { label: "Book a demo", href: DEMO_MAILTO },
    secondaryCta: { label: "See a transcript sample", href: "#feature-transcripts" },
    previewLabel: "Sukū preview",
}

export const STATS_SECTION = {
    title: "Designed for the way African universities actually grade",
    stats: [
        { value: "8 000+", label: "students", caption: "Supported on the Institution plan" },
        { value: "0s", label: "transcript wait", caption: "Generated on demand by the student" },
        { value: "3", label: "levels", caption: "Teacher → Admin → Student workflow" },
        { value: "100%", label: "tamper-resistant", caption: "Every grade change logged and signed" },
    ],
}

export interface FeatureDetail {
    id: string
    number: string
    title: string
    description: string
    bullets: string[]
    previewLabel: string
    screen: "grades" | "gpa" | "transcript" | "structure"
}

export const FEATURES_SECTION = {
    title: "Every feature, in depth",
    subtitle: "Pick a card to read the detail — click any card with a preview to view the screenshot.",
    items: [
        {
            id: "grades",
            number: "01",
            title: "Five evaluation types, one screen, zero Excel",
            description:
                "Teachers enter grades per student per course, categorised by evaluation type. Each grade links to an evaluation type, not just a raw score, so the audit trail is meaningful. Teachers see only their assigned courses; admins manage all and can bulk-import via Excel.",
            bullets: [
                "Per-course grade table with student names + score columns by eval type",
                "Bulk Excel import for end-of-term grade entry",
                "Teachers cannot see other teachers' grades (enforced server-side)",
                "Auto-email to student on every grade entry/modification",
            ],
            previewLabel: "Voir l'écran",
            screen: "grades",
        },
        {
            id: "gpa",
            number: "02",
            title: "GPA computed correctly. Mentions assigned the way you do them.",
            description:
                "Average calculator does weighted average (course credit × grade) ÷ total credits, then assigns the standard Francophone honors mention.",
            bullets: [
                "Built-in French nomenclature — not generic A/B/C grading",
                "Pass threshold at 10/20 — the African university standard",
            ],
            previewLabel: "Voir l'écran",
            screen: "gpa",
        },
        {
            id: "transcripts",
            number: "03",
            title: "University-branded PDFs, generated server-side in one click",
            description:
                "Server-side iText + PDFBox renders the official transcript: university logo, institution info, per-semester course table with code/name/grade/credit/mention, calculated general GPA, mention, and result status.",
            bullets: [
                "Multi-university branding — supports group institutions",
                "Batch generation: select N students × M semesters → one ZIP download",
                "Email-send option attaches the transcript PDF directly to the student",
            ],
            previewLabel: "Voir l'écran",
            screen: "transcript",
        },
        {
            id: "structure",
            number: "04",
            title: "Built around the semester/credit reality of African higher education",
            description:
                "Admin defines Majors, Levels, Semesters, and Courses. A custom validator enforces academic calendar coherence.",
            bullets: [
                "University year format strictly enforced",
                "Custom date validator blocks semesters that start before their creation date",
                "Teachers see only their assigned courses; admins manage all",
                "Per-course evaluation ponderation editable from admin UI",
            ],
            previewLabel: "Voir l'écran",
            screen: "structure",
        },
    ] satisfies FeatureDetail[],
}

export const TECH_STACK_SECTION = {
    title: "Enterprise Java + S3-compatible storage. Yours to own.",
    subtitle:
        "Built on a stack universities can self-host, audit, and pass to a successor admin team without vendor lock-in.",
    columns: [
        {
            name: "Frontend",
            items: [
                "Next.js 15.3",
                "React 19",
                "TypeScript",
                "Tailwind 4",
                "Radix UI (14 primitives)",
                "React Hook Form",
                "Zod",
                "TanStack Query",
                "TanStack Table",
                "NextAuth v5",
                "Lucide",
                "Sonner",
            ],
        },
        {
            name: "Backend",
            items: [
                "Spring Boot 3.3.11",
                "Java 21",
                "Spring Security",
                "Spring Data JPA",
                "Spring WebSocket",
                "PostgreSQL",
                "Hibernate",
                "Flyway",
                "JWT (JJWT)",
                "SpringDoc OpenAPI",
                "Maven",
            ],
        },
        {
            name: "PDF · Excel · Storage · Mail",
            items: [
                "iText 5.5.13",
                "PDFBox 3.0.2",
                "Apache POI 5.2.3",
                "MinIO 8.5.9 (S3-compatible)",
                "Spring JavaMail",
                "Recharts",
            ],
        },
    ],
}

export interface RoleDetail {
    id: string
    role: string
    description: string
    bullets: string[]
}

export const ROLES_SECTION = {
    title: "Designed for the people who run the institution",
    subtitle: "Every role gets a workflow that matches their daily reality.",
    roles: [
        {
            id: "registrar",
            role: "Registrar",
            description:
                "Enter grades for an entire class in one screen, organised by evaluation type. Pick the course, pick the evaluation type, type the scores by student.",
            bullets: [
                "Multi-faculty dashboard with grade-validation status per faculty",
                "Batch transcript generation: pick N students × M semesters → ZIP",
                "University info branding (logo + address) flows to every transcript automatically",
                "Bulk Excel import for legacy data migration",
            ],
        },
        {
            id: "teacher",
            role: "Teacher",
            description:
                "Enter grades for an entire class in one screen, organised by evaluation type. Pick the course, pick the evaluation type, type the scores by student.",
            bullets: [
                "Bulk grade entry table with student names + score columns",
                "Course list filtered to what you actually teach",
                "Evaluation type selector (Devoir, Test, Examen, Bonus, Travail de groupe)",
                "Submit-for-validation flow — admin reviews before publication",
            ],
        },
        {
            id: "student",
            role: "Student",
            description:
                "Download your official transcript on demand — university letterhead, calculated GPA, mention, fully signed. See your grades by course as soon as the staff validates.",
            bullets: [
                "Read-only grades view by semester",
                "Calculated running semester GPA + mention badge",
                "On-demand PDF download — no admin intervention",
                "Email notification on every new grade",
            ],
        },
        {
            id: "dean",
            role: "Dean",
            description:
                "Cross-faculty analytics — see grade distribution per course, pass rate per semester, mention distribution per program.",
            bullets: [
                "Mention distribution charts (% Excellent → Insuffisant per course)",
                "Year-on-year comparison views",
                "Filter by major, level, semester, teacher",
                "Excel export for council reports",
            ],
        },
    ] satisfies RoleDetail[],
}

export const COMPARISON_SECTION = {
    title: "From paper transcripts to instant downloads.",
    subtitle:
        "Drag the slider to see what changes when a faculty moves from Excel + paper to Sukū at the end of a session.",
    caption: "The end-of-session transcript workflow",
    before: {
        label: "Excel + paper",
        points: [
            "Grades collected across dozens of Excel sheets, one per teacher",
            "Manual GPA and mention calculation, re-checked by hand",
            "Transcripts typed and printed one by one, signed with a wet-ink stamp",
            "Students queue at the registrar's office to collect a paper copy",
            "No audit trail — a changed grade is a new sheet, not a logged event",
        ],
    },
    after: {
        label: "Sukū",
        points: [
            "Grades entered once, per course, per evaluation type — no spreadsheets",
            "GPA and mention computed automatically on the standard 10/20 scale",
            "University-branded PDF transcripts generated server-side in one click",
            "Students download their signed transcript on demand, any time",
            "Every grade change is logged, signed, and tamper-resistant",
        ],
    },
}

export interface PricingTier {
    id: string
    name: string
    yearlyPrice: string
    yearlyValue: number | null
    cta: { label: string; href: string }
    highlighted: boolean
    highlightLabel?: string
    features: string[]
}

export const PRICING_SECTION = {
    title: "Choose the perfect plan for your business",
    subtitle: "Scale your operations with flexible pricing that grows with your team. Start free, upgrade when you're ready.",
    toggle: { yearly: "Per Year", monthly: "Per Month" },
    monthlyNote: "billed annually",
    tiers: [
        {
            id: "pilot",
            name: "Pilot",
            yearlyPrice: "€290",
            yearlyValue: 290,
            cta: { label: "Get started", href: "/login" },
            highlighted: false,
            features: ["1 faculty", "Up to 1,000 students", "Full feature access", "Email support", "6-month engagement"],
        },
        {
            id: "institution",
            name: "Institution",
            yearlyPrice: "€790",
            yearlyValue: 790,
            cta: { label: "Book a call", href: DEMO_MAILTO },
            highlighted: true,
            highlightLabel: "Popular",
            features: [
                "Multi-faculty",
                "Up to 8,000 students",
                "Custom transcript templates",
                "Dedicated SDM",
                "99.5% uptime SLA",
                "Priority support",
                "Year-on-year analytics",
            ],
        },
        {
            id: "enterprise",
            name: "Enterprise",
            yearlyPrice: "Custom",
            yearlyValue: null,
            cta: { label: "Get started", href: "/login" },
            highlighted: false,
            features: [
                "Unlimited students",
                "White-labeling",
                "On-premise option",
                "Integration with existing registrar systems",
                "24/7 support",
                "Dedicated engineering team",
            ],
        },
    ] satisfies PricingTier[],
}

export interface DeploymentModel {
    id: string
    badge: string
    name: string
    description: string
}

export const DEPLOYMENT_SECTION = {
    title: "Deploy Sukū where your registry policy requires it.",
    subtitle:
        "Academic records are sensitive. Pick the model that aligns with your institution's data-residency policy.",
    models: [
        {
            id: "saas",
            badge: "Fastest",
            name: "SaaS",
            description: "Hosted on EU/Africa cloud regions, ready in a week. Best for pilot semesters and single-faculty deployments.",
        },
        {
            id: "on-premise",
            badge: "Most Sovereign",
            name: "On-Premise",
            description: "Full application on your campus. All your grades and transcripts remain within the university network.",
        },
        {
            id: "hybrid",
            badge: "Most Flexible",
            name: "Hybrid",
            description: "App on our cloud, PDFs + logos in your storage. Onboard fast, keep the records on your servers.",
        },
    ] satisfies DeploymentModel[],
}

export const CTA_SECTION = {
    eyebrow: "Ready to end paper transcripts at your university?",
    title: "End the paper-transcript era for your university.",
    subtitle:
        "Book a 30-minute call. We'll show you what running a session on Sukū looks like — from teacher grade entry to student PDF download — and scope a pilot for your next semester.",
    cta: { label: "Book a demo", href: DEMO_MAILTO },
}

export const FOOTER_LINKS = [
    {
        name: "Product",
        links: [
            { href: "#features", label: "Features" },
            { href: "#roles", label: "Roles" },
            { href: "#pricing", label: "Pricing" },
            { href: "#deployment", label: "Security" },
        ],
    },
    {
        name: "Company",
        links: [
            { href: `mailto:${DEMO_EMAIL}`, label: "Contact" },
            { href: "/login", label: "Sign in" },
        ],
    },
    {
        name: "Legal",
        links: [
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/terms", label: "Terms of Service" },
        ],
    },
] as const

export const META = {
    title: "Sukū — Academic Records & Grade Management for African Universities",
    description:
        "Sukū turns end-of-session grading into signed, tamper-resistant transcripts. Teacher grade entry, admin validation, and on-demand student PDF downloads — with a built-in French honors system and batch Excel/ZIP export.",
    keywords: [
        "academic records management",
        "grade management system",
        "transcript generation software",
        "university grade software",
        "African universities software",
        "student transcript PDF",
        "GPA calculation software",
        "registrar software",
        "academic transcript automation",
    ],
}
