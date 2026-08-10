import { ImageResponse } from "next/og"

export const contentType = "image/png"
export const size = { width: 1200, height: 630 }
export const alt = "Sukū: Academic Records & Grade Management for African Universities"

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "linear-gradient(135deg, #f7f5f3 0%, #efe9e2 50%, #f7f5f3 100%)",
                    fontFamily: "sans-serif",
                    padding: "80px",
                }}
            >
                {/* Subtle grid pattern */}
                <svg
                    style={{ position: "absolute", inset: 0, opacity: 0.06 }}
                    width="1200"
                    height="630"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <pattern id="og-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#4a3a2c" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#og-grid)" />
                </svg>

                {/* Brand mark */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "72px",
                        height: "72px",
                        borderRadius: "16px",
                        background: "#4a3a2c",
                        color: "white",
                        fontSize: "36px",
                        fontWeight: 700,
                        marginBottom: "28px",
                    }}
                >
                    S
                </div>

                {/* Headline */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        fontSize: "58px",
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: "#251d15",
                        textAlign: "center",
                        lineHeight: 1.15,
                        maxWidth: "920px",
                    }}
                >
                    <div style={{ display: "flex" }}>Transcripts in seconds.</div>
                    <div style={{ display: "flex" }}>
                        Grades <span style={{ color: "#4a3a2c", marginLeft: "0.3em" }}>validated, signed, locked.</span>
                    </div>
                </div>

                {/* Subtitle */}
                <div
                    style={{
                        fontSize: "22px",
                        color: "#6b5d4f",
                        textAlign: "center",
                        marginTop: "22px",
                        maxWidth: "760px",
                        lineHeight: 1.4,
                    }}
                >
                    Academic records &amp; grade management, built for African universities.
                </div>

                {/* Feature badges */}
                <div style={{ display: "flex", gap: "12px", marginTop: "36px" }}>
                    {["Signed Transcripts", "Audit Trail", "GDPR Aware"].map((feature) => (
                        <div
                            key={feature}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "8px 16px",
                                borderRadius: "9999px",
                                border: "1px solid rgba(74,58,44,0.2)",
                                fontSize: "15px",
                                color: "#4a3a2c",
                            }}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#4a3a2c"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {feature}
                        </div>
                    ))}
                </div>
            </div>
        ),
        { ...size },
    )
}
