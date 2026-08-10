import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Sukū — Academic Records & Grade Management",
        short_name: "Sukū",
        description:
            "Transcripts in seconds. Grades validated, signed, locked — academic records and grade management for African universities.",
        start_url: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#f7f5f3",
        theme_color: "#f7f5f3",
        icons: [
            { src: "/icon", sizes: "32x32", type: "image/png", purpose: "any" },
            { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "any" },
        ],
    }
}
