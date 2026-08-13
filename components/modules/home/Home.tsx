import { Inter } from "next/font/google"
import { ThemeToggleFab } from "@/components/global"
import {
    HomeNav,
    HomeHero,
    HomeLogoCloud,
    HomeFeaturesFour,
    HomeFeaturesFive,
    HomeContent,
    HomeFeatures,
    HomeRoles,
    HomeDeployment,
    HomeStats,
    HomePricing,
    HomeFaqs,
    HomeTestimonials,
    HomeCta,
    HomeFooter,
} from "@/components/modules/home"
import { LandingJsonLd } from "./json-ld"

const interSans = Inter({ subsets: ["latin"], variable: "--font-landing-sans" })

export function Home() {
    return (
        <div className={`theme-landing ${interSans.variable} bg-background text-foreground min-h-screen font-sans`}>
            <LandingJsonLd />
            <HomeNav />
            <HomeHero />
            <HomeLogoCloud />
            <HomeFeaturesFour />
            <HomeFeaturesFive />
            <HomeContent />
            <HomeFeatures />
            <HomeRoles />
            <HomeDeployment />
            <HomeStats />
            <HomePricing />
            <HomeFaqs />
            <HomeTestimonials />
            <HomeCta />
            <HomeFooter />
            <ThemeToggleFab />
        </div>
    )
}
