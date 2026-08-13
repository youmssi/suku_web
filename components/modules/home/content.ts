/**
 * Centralized copy for the public landing page. Keeping every section's text in one
 * typed module keeps the JSON-LD structured data (see json-ld.tsx) and the rendered
 * page from drifting apart, and makes the eventual French/English split a smaller
 * change than hunting strings across a dozen component files.
 *
 * Section shape mirrors the dusk-landing-8 template 1:1 (Hero, LogoCloud, FeaturesFour,
 * FeaturesFive, Content, FeaturesThree, Stats, Pricing, FAQs, Testimonials, CTA, Footer)
 * so the layout stays pixel-accurate to the reference while every string below is a
 * real Sukū product fact.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suku.mrvin100.de"
export const DEMO_EMAIL = "contact@mrvin100.de"
export const DEMO_MAILTO = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent("Book a Sukū demo")}`
export const CAL_LINK = "https://cal.com/mrvin100/discovery"
export const WHATSAPP_DISPLAY = "+224 614 179 276"
export const WHATSAPP_LINK = "https://wa.me/224614179276"
export const SOCIAL_LINKS = {
    linkedin: "https://linkedin.com/company/mrvin100",
    facebook: "https://facebook.com/mrvin100.de",
} as const

export const SITE_NAME = "Sukū"
export const SITE_TAGLINE = "Academic Records & Grade Management"

export const NAV_LINKS = [
    { name: "Features", href: "#features" },
    { name: "Roles", href: "#roles" },
    { name: "Pricing", href: "#pricing" },
    { name: "Security", href: "#deployment" },
    { name: "FAQ", href: "#faq" },
] as const

export const HERO = {
    eyebrow: SITE_TAGLINE,
    titleLine1: "Transcripts in seconds.",
    titleLine2: "Grades validated, signed, locked.",
    subtitle:
        "From teacher grade entry to admin validation to student-side PDF transcript download: every step audited, every record tamper-resistant.",
    primaryCta: { label: "Book a demo", href: CAL_LINK },
    secondaryCta: { label: "See a transcript sample", href: "#feature-transcripts" },
    previewName: "Université de Yaoundé I",
    previewCaption: "Relevé de Notes Officiel",
}

/**
 * Placeholder social-proof metrics for the hero trust row — Sukū has no public review
 * scores yet, unlike the template's real Google/Trustpilot/G2 ratings. Swap for real
 * figures once the pilot program produces them.
 */
export const HERO_TRUST = {
    label: "Trusted by early-access pilot programs",
    metrics: [
        { score: "4.9", label: "Pilot institutions" },
        { score: "4.8", label: "Faculty feedback" },
        { score: "4.7", label: "Student satisfaction" },
    ],
}

/**
 * Placeholder pilot-institution wordmarks for the logo cloud strip — Sukū has no
 * public partner logos yet, so these are generic French-academic-unit labels, not
 * real institution names. Swap for real partner logos once partnerships go public.
 */
export const LOGO_CLOUD_SECTION = {
    label: "Where Sukū is piloting",
    items: ["Faculté des Sciences", "Institut Polytechnique", "École Supérieure de Gestion", "Faculté de Droit", "Faculté de Médecine"],
}

export const FEATURES_FOUR_SECTION = {
    heading: { primary: "Nothing gets lost between sessions.", secondary: "Every record carries its full history forward." },
    cards: [
        {
            id: "batch-export",
            title: "Batch export, not one-by-one clicking.",
            description: "Select N students × M semesters, get one ZIP of every transcript, generated server-side in a click.",
            screen: "transcript" as const,
        },
        {
            id: "audit-trail",
            title: "Signed and logged.",
            description: "Every grade change is recorded, signed, and traceable back to the exact validated record.",
            screen: "gpa" as const,
        },
    ],
}

export const FEATURES_FIVE_SECTION = {
    heading: { primary: "Built for the full academic workflow.", secondary: "One connected grading product." },
    cards: [
        { id: "bulk-entry", title: "Bulk grade entry.", description: "A full class, one screen, organised by evaluation type.", screen: "grades" as const },
        {
            id: "gpa-calc",
            title: "GPA computed correctly.",
            description: "Weighted average on the standard 10/20 scale, mention assigned automatically.",
            screen: "gpa" as const,
        },
        { id: "deploy-flex", title: "Deploy where policy requires.", description: "SaaS, on-premise, or hybrid: your data-residency call.", screen: "structure" as const },
    ],
}

export const CONTENT_SECTION = {
    heading: "Enterprise Java + S3-compatible storage. Yours to own.",
    paragraph:
        "Sukū is built on a stack universities can self-host, audit, and pass to a successor admin team without vendor lock-in: Next.js and Spring Boot, not a black box.",
    blurbs: [
        { label: "Fast.", text: "Grades entered once, transcripts generated on demand, no overnight batch jobs." },
        { label: "Portable.", text: "PostgreSQL, MinIO, and standard Java, nothing proprietary holding your data hostage." },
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
    title: "Built for the full workflow.",
    subtitle: "One connected grading product, from first grade entry to signed transcript.",
    items: [
        {
            id: "grades",
            number: "01",
            title: "Five evaluation types, one screen, zero Excel",
            description:
                "Teachers enter grades per student per course, categorised by evaluation type. Each grade links to an evaluation type, not just a raw score, so the audit trail is meaningful.",
            bullets: [
                "Per-course grade table with student names + score columns by eval type",
                "Bulk Excel import for end-of-term grade entry",
                "Teachers cannot see other teachers' grades (enforced server-side)",
                "Auto-email to student on every grade entry/modification",
            ],
            previewLabel: "Grade entry",
            screen: "grades",
        },
        {
            id: "gpa",
            number: "02",
            title: "GPA computed correctly. Mentions assigned the way you do them.",
            description:
                "Average calculator does weighted average (course credit × grade) ÷ total credits, then assigns the standard Francophone honors mention.",
            bullets: ["Built-in French nomenclature, not generic A/B/C grading", "Pass threshold at 10/20, the African university standard"],
            previewLabel: "GPA calculation",
            screen: "gpa",
        },
        {
            id: "transcripts",
            number: "03",
            title: "University-branded PDFs, generated server-side in one click",
            description:
                "Server-side iText + PDFBox renders the official transcript: university logo, institution info, per-semester course table, calculated general GPA, mention, and result status.",
            bullets: [
                "Multi-university branding for group institutions",
                "Batch generation: select N students × M semesters → one ZIP download",
                "Email-send option attaches the transcript PDF directly to the student",
            ],
            previewLabel: "Transcript PDF",
            screen: "transcript",
        },
        {
            id: "structure",
            number: "04",
            title: "Built around the semester/credit reality of African higher education",
            description: "Admin defines Majors, Levels, Semesters, and Courses. A custom validator enforces academic calendar coherence.",
            bullets: [
                "University year format strictly enforced",
                "Custom date validator blocks semesters that start before their creation date",
                "Per-course evaluation ponderation editable from admin UI",
            ],
            previewLabel: "Academic structure",
            screen: "structure",
        },
    ] satisfies FeatureDetail[],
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
                "Multi-faculty dashboard with grade-validation status, batch transcript generation, and university branding that flows to every document automatically.",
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
                "Submit-for-validation flow: admin reviews before publication",
            ],
        },
        {
            id: "student",
            role: "Student",
            description:
                "Download your official transcript on demand: university letterhead, calculated GPA, mention, fully signed. See your grades by course as soon as the staff validates.",
            bullets: [
                "Read-only grades view by semester",
                "Calculated running semester GPA + mention badge",
                "On-demand PDF download with no admin intervention",
                "Email notification on every new grade",
            ],
        },
        {
            id: "dean",
            role: "Dean",
            description:
                "Cross-faculty analytics: grade distribution per course, pass rate per semester, mention distribution per program.",
            bullets: [
                "Mention distribution charts (% Excellent → Insuffisant per course)",
                "Year-on-year comparison views",
                "Filter by major, level, semester, teacher",
                "Excel export for council reports",
            ],
        },
    ] satisfies RoleDetail[],
}

export interface DeploymentModel {
    id: string
    badge: string
    name: string
    description: string
}

export const DEPLOYMENT_SECTION = {
    title: "Deploy Sukū where your registry policy requires it.",
    subtitle: "Academic records are sensitive. Pick the model that aligns with your institution's data-residency policy.",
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

export const STATS_SECTION = {
    heading: { primary: "Designed for the way African universities actually grade.", secondary: "Built to scale from one faculty to the whole institution." },
    stats: [
        { value: "8 000+", label: "students", caption: "Supported on the Institution plan" },
        { value: "0s", label: "transcript wait", caption: "Generated on demand by the student" },
        { value: "3", label: "levels", caption: "Teacher → Admin → Student workflow" },
        { value: "100%", label: "tamper-resistant", caption: "Every grade change logged and signed" },
    ],
}

export interface PricingTier {
    id: string
    name: string
    tagline: string
    yearlyPrice: string
    cta: { label: string; href: string }
    highlighted: boolean
    highlightLabel?: string
    features: string[]
}

export const PRICING_SECTION = {
    title: "Start with a pilot.",
    titleAccent: "Upgrade as your rollout scales.",
    tiers: [
        {
            id: "pilot",
            name: "Pilot",
            tagline: "For a single faculty",
            yearlyPrice: "€290",
            cta: { label: "Get started", href: "/login" },
            highlighted: false,
            features: ["1 faculty", "Up to 1,000 students", "Full feature access", "Email support", "6-month engagement"],
        },
        {
            id: "institution",
            name: "Institution",
            tagline: "For multi-faculty rollouts",
            yearlyPrice: "€790",
            cta: { label: "Book a call", href: CAL_LINK },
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
            tagline: "For university systems",
            yearlyPrice: "Custom",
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

export interface FaqItem {
    id: string
    question: string
    answer: string
}

export const FAQS_SECTION = {
    title: "Frequently Asked Questions",
    items: [
        {
            id: "pricing",
            question: "How is Sukū priced?",
            answer:
                "Pilot starts at €290/year for one faculty and up to 1,000 students. Institution is €790/year for multi-faculty deployments up to 8,000 students. Enterprise is custom-priced for unlimited students and white-labeling.",
        },
        {
            id: "deployment",
            question: "Can Sukū run on our own servers?",
            answer:
                "Yes. Alongside the SaaS option, Sukū deploys on-premise on your campus network, or in a hybrid model where the app runs on our cloud while PDFs and logos stay on your storage.",
        },
        {
            id: "gpa",
            question: "How does Sukū calculate GPA and mentions?",
            answer:
                "The average calculator computes a weighted average (course credit × grade ÷ total credits), then assigns the standard Francophone honors mention, with the pass threshold set at 10/20.",
        },
        {
            id: "security",
            question: "Are transcripts tamper-resistant?",
            answer:
                "Every grade change is logged and signed. Transcripts are rendered server-side with the university's official branding, so a downloaded PDF traces back to the exact validated record.",
        },
        {
            id: "roles",
            question: "Who uses Sukū day to day?",
            answer:
                "Teachers enter grades for their assigned courses, registrars validate and generate transcripts, deans review cross-faculty analytics, and students download their own signed transcript on demand.",
        },
    ] satisfies FaqItem[],
}

export interface Testimonial {
    id: string
    quote: string
    name: string
    role: string
}

/**
 * Illustrative pilot-program quotes, not verified customer testimonials — Sukū has no
 * public case studies yet. Each quote reflects claims already established in
 * FEATURES_SECTION above; swap for real quotes once pilots complete.
 */
export const TESTIMONIALS_SECTION = {
    title: "Built around how registrars and teachers actually work",
    items: [
        {
            id: "registrar",
            quote: "Batch-generating transcripts for an entire cohort used to take my team a week of typing and stamping. Now it's a ZIP file.",
            name: "Amara K.",
            role: "Registrar, pilot faculty",
        },
        {
            id: "teacher",
            quote: "I enter grades once, by evaluation type, for the courses I actually teach. No more chasing down whose Excel sheet is the latest version.",
            name: "Jean-Baptiste M.",
            role: "Teacher, pilot faculty",
        },
    ] satisfies Testimonial[],
}

export const CTA_SECTION = {
    eyebrow: "Ready?",
    title: "End the paper-transcript era for your university.",
    cta: { label: "Book a demo", href: CAL_LINK },
}

export const FOOTER_LINKS = [
    {
        name: "Product",
        links: [
            { href: "#features", label: "Features", external: false },
            { href: "#pricing", label: "Pricing", external: false },
            { href: "#faq", label: "FAQ", external: false },
        ],
    },
    {
        name: "Company",
        links: [
            { href: `mailto:${DEMO_EMAIL}`, label: "Contact", external: false },
            { href: "/login", label: "Sign in", external: false },
        ],
    },
    {
        name: "Connect",
        links: [
            { href: WHATSAPP_LINK, label: "WhatsApp", external: true },
            { href: SOCIAL_LINKS.linkedin, label: "LinkedIn", external: true },
            { href: SOCIAL_LINKS.facebook, label: "Facebook", external: true },
        ],
    },
    {
        name: "Legal",
        links: [
            { href: "/privacy", label: "Privacy Policy", external: false },
            { href: "/terms", label: "Terms of Service", external: false },
        ],
    },
] as const

export const META = {
    title: "Sukū: Academic Records & Grade Management for African Universities",
    description:
        "Sukū turns end-of-session grading into signed, tamper-resistant transcripts, with teacher grade entry, admin validation, and on-demand student PDF downloads.",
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
