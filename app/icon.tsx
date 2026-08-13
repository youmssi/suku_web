import { ImageResponse } from "next/og"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

export default function Icon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#b5502d",
                    borderRadius: 7,
                }}
            >
                <svg width="20" height="20" viewBox="0 0 120 120" fill="none">
                    <path
                        d="M27,57 C33,66 42,77 49,74 C58,71 65,53 73,37 C79,25 84,17 91,11"
                        stroke="#ffffff"
                        strokeWidth="13"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <rect x="83" y="6" width="19" height="7" rx="3.5" fill="#ffffff" transform="rotate(-32 92.5 9.5)" />
                </svg>
            </div>
        ),
        { ...size },
    )
}
