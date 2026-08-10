import { META, PRICING_SECTION, SITE_NAME, SITE_URL } from "./content"

/**
 * Structured data for the landing page: Organization and SoftwareApplication (with
 * the real Pilot/Institution price points, so the markup never claims something the
 * page itself does not show). Rendered once from Home.tsx.
 */
export function LandingJsonLd() {
    const organization = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon`,
    }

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
            lowPrice: String(PRICING_SECTION.tiers[0].yearlyValue ?? 0),
            highPrice: String(PRICING_SECTION.tiers[1].yearlyValue ?? 0),
            offerCount: PRICING_SECTION.tiers.length,
        },
    }

    return (
        <>
            {[organization, application].map((schema) => (
                <script
                    key={schema["@type"]}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
                />
            ))}
        </>
    )
}
