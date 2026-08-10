import type { MetadataRoute } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suku.mrvin100.de"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // Authenticated dashboards carry no indexable content and expose
            // per-role, tenant-specific data — they must never be crawled.
            disallow: ["/api/", "/dashboard", "/unauthorized"],
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
    }
}
