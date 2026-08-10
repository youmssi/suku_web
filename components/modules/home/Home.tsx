import {
    HomeNav,
    HomeHero,
    HomeStats,
    HomeFeatures,
    HomeTechStack,
    HomeRoles,
    HomeComparison,
    HomePricing,
    HomeDeployment,
    HomeCta,
    HomeFooter,
} from "@/components/modules/home"
import { LandingJsonLd } from "./json-ld"

export function Home() {
    return (
        <div className="bg-background min-h-screen">
            <LandingJsonLd />
            <HomeNav />
            <HomeHero />
            <HomeStats />
            <HomeFeatures />
            <HomeTechStack />
            <HomeRoles />
            <HomeComparison />
            <HomePricing />
            <HomeDeployment />
            <HomeCta />
            <HomeFooter />
        </div>
    )
}
