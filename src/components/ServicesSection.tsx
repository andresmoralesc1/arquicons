import * as React from "react"
import { SERVICES } from "@/data/arquiconsData"
import { ArrowRight } from "lucide-react"

export default function ServicesSection() {
  const [activeTab, setActiveTab] = React.useState<string>("residencial")
  const activeService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0]

  return (
    <section id="sectores" className="py-28 sm:py-36 bg-[#faf9f6] dark:bg-[#0c0a09] border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-16 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 dark:text-red-500 font-medium">
              Líneas de Especialidad
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-neutral-100 mt-2">
              Sectores de Construcción
            </h2>
          </div>

          {/* Minimalist Index Tabs */}
          <div className="flex flex-wrap gap-4 sm:gap-6 font-mono text-xs">
            {SERVICES.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveTab(service.id)}
                className={`transition-colors pb-1 border-b-2 ${
                  activeTab === service.id
                    ? "border-red-600 text-neutral-900 dark:text-white font-semibold"
                    : "border-transparent text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"
                }`}
              >
                0{idx + 1}. {service.title.replace('Arquitectura ', '').replace('Construcción ', '').replace('Infraestructura ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Minimalist Editorial Content - Large clean photography and typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Showcase */}
          <div className="lg:col-span-7 relative group overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900 aspect-[16/11]">
            <img
              src={activeService.image}
              alt={activeService.title}
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
            />
            <div className="absolute bottom-6 left-6 z-10 text-white font-mono text-xs bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded">
              {activeService.subtitle}
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono text-red-600 dark:text-red-500 uppercase tracking-widest block">
                {activeService.subtitle}
              </span>
              <h3 className="text-3xl font-light text-neutral-900 dark:text-neutral-100 tracking-tight">
                {activeService.title}
              </h3>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-light leading-relaxed">
                {activeService.description}
              </p>
            </div>

            {/* Metric in large architectural scale */}
            <div className="border-y border-neutral-200/80 dark:border-neutral-800/80 py-4 flex items-baseline justify-between">
              <span className="text-xs font-mono text-neutral-500 uppercase">{activeService.stats.label}</span>
              <span className="text-2xl font-mono font-light text-neutral-900 dark:text-neutral-100">
                {activeService.stats.value}
              </span>
            </div>

            {/* Scope / Specifications list */}
            <ul className="space-y-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
              {activeService.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#cotizar"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white hover:text-red-600 dark:hover:text-red-500 transition-colors border-b border-neutral-900 dark:border-white pb-1"
              >
                <span>Solicitar Asesoría en {activeService.title.split(" ")[1]}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
