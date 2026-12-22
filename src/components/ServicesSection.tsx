import * as React from "react"
import { SERVICES } from "@/data/arquiconsData"
import { ArrowRight, Building2 } from "lucide-react"
import type { QuotePrefill } from "@/components/QuoteSection"

interface ServicesSectionProps {
  activeTab?: string
  onTabChange?: (tabId: string) => void
  onRequestQuote?: (prefill: QuotePrefill) => void
}

const SECTOR_QUOTE_MAP: Record<string, string> = {
  residencial: "Residencial",
  comercial: "Comercial",
  industrial: "Industrial",
  hoteles: "Hoteles",
  eds: "EDS",
}

const TAB_LABELS: Record<string, string> = {
  residencial: "Residencial",
  comercial: "Comercial",
  industrial: "Industrial",
  hoteles: "Hotelero",
  eds: "EDS",
}

export default function ServicesSection({
  activeTab: controlledTab,
  onTabChange,
  onRequestQuote,
}: ServicesSectionProps) {
  const [internalTab, setInternalTab] = React.useState<string>("residencial")
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})

  const activeTab = controlledTab ?? internalTab
  const setActiveTab = (id: string) => {
    setInternalTab(id)
    onTabChange?.(id)
  }

  const activeService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0]
  const isImageBroken = Boolean(failedImages[activeService.id])

  return (
    <section id="sectores" className="py-24 sm:py-32 bg-white border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-14 border-b border-stone-200 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Líneas de Especialidad
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Sectores de Construcción
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Sectores de especialidad"
            className="flex flex-wrap gap-4 sm:gap-6 font-mono text-xs"
          >
            {SERVICES.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`tab-sector-${service.id}`}
                aria-selected={activeTab === service.id}
                aria-controls={`panel-sector-${service.id}`}
                onClick={() => setActiveTab(service.id)}
                className={`transition-colors py-1.5 border-b-2 whitespace-nowrap ${
                  activeTab === service.id
                    ? "border-red-600 text-neutral-900 font-semibold"
                    : "border-transparent text-neutral-600 hover:text-neutral-900"
                }`}
              >
                0{idx + 1}. {TAB_LABELS[service.id] ?? service.title}
              </button>
            ))}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-sector-${activeService.id}`}
          aria-labelledby={`tab-sector-${activeService.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          {/* Visual Showcase */}
          <div className="lg:col-span-7 relative group overflow-hidden rounded-xl bg-[#faf3eb] border border-stone-200 aspect-[16/11]">
            {isImageBroken ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center text-neutral-600">
                <Building2 className="w-8 h-8 text-red-700" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-900">
                  {activeService.title}
                </span>
                <span className="text-xs text-neutral-600">{activeService.subtitle}</span>
              </div>
            ) : (
              <img
                src={activeService.image}
                alt={`${activeService.title} — ${activeService.subtitle}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeService.id]: true }))
                }
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
            )}
            <div className="absolute bottom-5 left-5 z-10 text-neutral-900 font-mono text-xs bg-white/95 px-3 py-1.5 rounded border border-stone-200 shadow-xs">
              {activeService.subtitle}
            </div>
          </div>

          {/* Details */}
          <div key={activeService.id} className="arq-fade-up lg:col-span-5 space-y-7">
            <div className="space-y-3">
              {activeService.logo && (
                <div className="mb-4 inline-flex items-center rounded-lg border border-stone-200 bg-white px-4 py-3 shadow-xs">
                  <img
                    src={activeService.logo}
                    alt={`Logo oficial — ${activeService.title}`}
                    className="h-16 sm:h-20 w-auto object-contain"
                  />
                </div>
              )}
              <span className="text-xs font-mono text-red-700 uppercase tracking-widest block">
                {activeService.subtitle}
              </span>
              <h3 className="text-3xl font-light text-neutral-900 tracking-tight">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                {activeService.description}
              </p>
            </div>

            {/* Metric */}
            <div className="border-y border-stone-200 py-4 flex items-baseline justify-between gap-4">
              <span className="text-xs font-mono text-neutral-600 uppercase">
                {activeService.stats.label}
              </span>
              <span className="text-2xl font-mono font-normal text-neutral-900 tabular-nums shrink-0">
                {activeService.stats.value}
              </span>
            </div>

            {/* Scope list */}
            <ul className="space-y-2.5 text-sm text-neutral-700">
              {activeService.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote?.({
                    sector: SECTOR_QUOTE_MAP[activeService.id] ?? "Residencial",
                    message: `Solicito asesoría técnica en ${activeService.title.toLowerCase()}.`,
                  })
                }
                className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-700 transition-colors border-b border-neutral-900 hover:border-red-700 pb-1"
              >
                <span>Solicitar asesoría en {activeService.title}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
