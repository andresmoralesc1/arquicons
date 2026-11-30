import StickyNavbar from "@/components/StickyNavbar"
import ArchitecturalHero from "@/components/ArchitecturalHero"
import PillarsSection from "@/components/PillarsSection"
import RenderVsRealSlider from "@/components/RenderVsRealSlider"
import ServicesSection from "@/components/ServicesSection"
import ConstructionProcessTimeline from "@/components/ConstructionProcessTimeline"
import ProjectsSection from "@/components/ProjectsSection"
import BudgetCalculator from "@/components/BudgetCalculator"
import LocationsSection from "@/components/LocationsSection"
import QuoteSection from "@/components/QuoteSection"
import Footer from "@/components/Footer"
import FloatingWhatsApp from "@/components/FloatingWhatsApp"

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-red-500 selection:text-white relative">
      {/* Sticky Header with Backdrop Blur on Scroll */}
      <StickyNavbar />

      {/* Hero Section inspired by SketchCityHero & localized for Architecture */}
      <ArchitecturalHero />

      {/* Main Content Sections */}
      <main className="flex-1">
        <PillarsSection />
        <RenderVsRealSlider />
        <ServicesSection />
        <ConstructionProcessTimeline />
        <ProjectsSection />
        <BudgetCalculator />
        <LocationsSection />
        <QuoteSection />
      </main>

      {/* Modern Footer */}
      <Footer />

      {/* Floating WhatsApp with Country Switcher */}
      <FloatingWhatsApp />
    </div>
  )
}
