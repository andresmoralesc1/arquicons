import * as React from "react"
import StickyNavbar from "@/components/StickyNavbar"
import ArchitecturalHero from "@/components/ArchitecturalHero"
import PillarsSection from "@/components/PillarsSection"
import RenderVsRealSlider from "@/components/RenderVsRealSlider"
import ServicesSection from "@/components/ServicesSection"
import ConstructionProcessTimeline from "@/components/ConstructionProcessTimeline"
import ProjectsSection from "@/components/ProjectsSection"
import BudgetCalculator from "@/components/BudgetCalculator"
import LocationsSection from "@/components/LocationsSection"
import QuoteSection, { type QuotePrefill } from "@/components/QuoteSection"
import Footer from "@/components/Footer"
import FloatingWhatsApp from "@/components/FloatingWhatsApp"

export default function App() {
  const [activeSectorId, setActiveSectorId] = React.useState<string>("residencial")
  const [quotePrefill, setQuotePrefill] = React.useState<QuotePrefill | null>(null)

  const handleSelectSector = React.useCallback((sectorId: string) => {
    setActiveSectorId(sectorId)
  }, [])

  const handleRequestQuote = React.useCallback((prefill: QuotePrefill) => {
    setQuotePrefill({ ...prefill, timestamp: Date.now() })
    const el = document.getElementById("cotizar")
    el?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <div
      id="top"
      className="min-h-screen bg-[#faf3eb] text-[#2b3033] flex flex-col font-sans selection:bg-red-600 selection:text-white relative"
    >
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-neutral-900 focus:text-white focus:text-xs focus:font-mono"
      >
        Ir al contenido principal
      </a>

      {/* Sticky Navigation visible on scroll */}
      <StickyNavbar />

      {/* Hero Section */}
      <ArchitecturalHero onSelectSector={handleSelectSector} />

      {/* Main Content Sections */}
      <main id="contenido-principal" className="flex-1">
        <PillarsSection />
        <RenderVsRealSlider onRequestQuote={handleRequestQuote} />
        <ServicesSection
          activeTab={activeSectorId}
          onTabChange={setActiveSectorId}
          onRequestQuote={handleRequestQuote}
        />
        <ConstructionProcessTimeline onRequestQuote={handleRequestQuote} />
        <ProjectsSection onRequestQuote={handleRequestQuote} />
        <BudgetCalculator onRequestQuote={handleRequestQuote} />
        <LocationsSection />
        <QuoteSection key={quotePrefill?.timestamp ?? 0} prefill={quotePrefill} />
      </main>

      {/* Architectural Ticket Stub Footer */}
      <Footer />

      {/* Floating WhatsApp with Country Switcher */}
      <FloatingWhatsApp />
    </div>
  )
}
