import type { Metadata } from "next"
import {LoginForm} from "@/components/modules/auth";

export const metadata: Metadata = {
    title: "Sign In",
    description: "Sign in to Sukū to manage grades, validate transcripts, or download your signed academic records.",
    alternates: { canonical: "/login" },
    robots: { index: true, follow: false },
}

export default function LoginPage() {
    return <LoginForm/>
}