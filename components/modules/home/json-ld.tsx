import { DEMO_EMAIL, FAQS_SECTION, META, PRICING_SECTION, SITE_NAME, SITE_URL, SOCIAL_LINKS, WHATSAPP_DISPLAY } from "./content"

/**
 * Structured data for the landing page: Organization, SoftwareApplication (with the
 * real Pilot/Institution price points, so the markup never claims something the page
 * itself does not show), and FAQPage. Rendered once from Home.tsx.
 */
export function LandingJsonLd() {
    const organization = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon`,
        sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.facebook],
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "sales",
            email: DEMO_EMAIL,
            telephone: WHATSAPP_DISPLAY,
        },
    }

    const numericPrices = PRICING_SECTION.tiers
        .map((tier) => Number(tier.yearlyPrice.replace(/[^0-9]/g, "")))
        .filter((value) => Number.isFinite(value) && value > 0)

    const application = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        url: SITE_URL,
        description: META.description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: "en",
        offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: String(Math.min(...numericPrices)),
            highPrice: String(Math.max(...numericPrices)),
            offerCount: PRICING_SECTION.tiers.length,
        },
    }

    const faq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS_SECTION.items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
    }

    return (
        <>
            {[organization, application, faq].map((schema) => (
                <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}
        </>
    )
}
