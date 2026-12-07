import * as React from "react"
import { MessageSquare, X, Send, ArrowUpRight } from "lucide-react"

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [selectedCountry, setSelectedCountry] = React.useState<"CO" | "CR">("CO")
  const [customText, setCustomText] = React.useState("")
  const containerRef = React.useRef<HTMLDivElement>(null)

  const config = {
    CO: {
      phone: "573170784736",
      label: "Colombia",
      subtext: "Atención para Bogotá, Cundinamarca y cobertura nacional.",
    },
    CR: {
      phone: "50671515605",
      label: "Costa Rica",
      subtext: "Atención para San José, Escazú y cobertura Centroamérica.",
    },
  }

  const current = config[selectedCountry]

  React.useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    const handleOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    window.addEventListener("keydown", handleKey)
    document.addEventListener("pointerdown", handleOutside)
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.removeEventListener("pointerdown", handleOutside)
    }
  }, [isOpen])

  const buildWaHref = (text?: string) => {
    const msg = encodeURIComponent(
      text ||
        customText.trim() ||
        "Hola Arquicons, deseo información sobre sus servicios de arquitectura y construcción.",
    )
    return `https://wa.me/${current.phone}?text=${msg}`
  }

  const presets = [
    "Deseo cotizar una obra o proyecto nuevo.",
    "Requiero diseño arquitectónico y modelado 3D BIM.",
    "Asesoría en trámite de licencias de construcción.",
  ]

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-50 select-none print:hidden">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asesoría por WhatsApp de Arquicons"
          className="mb-3 w-[320px] sm:w-[370px] overflow-hidden rounded-xl bg-white border border-stone-200 shadow-2xl arq-pop"
        >
          {/* Header */}
          <div className="bg-[#faf3eb] text-neutral-900 p-4 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center font-mono text-xs font-semibold tracking-wider text-neutral-900">
                AQ
              </div>
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-neutral-900">
                  ARQUICONS S.A.S.
                </h4>
                <p className="text-[11px] font-mono text-neutral-600 mt-0.5">
                  Dirección Técnica · {current.label}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-w-9 min-h-9 flex items-center justify-center rounded-lg text-neutral-600 hover:text-neutral-950 hover:bg-white transition-colors"
              aria-label="Cerrar ventana de WhatsApp"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* Country Tabs */}
            <div>
              <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium mb-2">
                Seleccione Sede Operativa
              </span>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Sede operativa">
                <button
                  type="button"
                  aria-pressed={selectedCountry === "CO"}
                  onClick={() => setSelectedCountry("CO")}
                  className={`p-2.5 rounded-lg border text-xs font-mono transition-colors ${
                    selectedCountry === "CO"
                      ? "bg-[#faf3eb] text-neutral-900 border-red-600 font-semibold"
                      : "bg-white border-stone-200 text-neutral-700 hover:bg-[#faf3eb]/60"
                  }`}
                >
                  Colombia
                </button>

                <button
                  type="button"
                  aria-pressed={selectedCountry === "CR"}
                  onClick={() => setSelectedCountry("CR")}
                  className={`p-2.5 rounded-lg border text-xs font-mono transition-colors ${
                    selectedCountry === "CR"
                      ? "bg-[#faf3eb] text-neutral-900 border-red-600 font-semibold"
                      : "bg-white border-stone-200 text-neutral-700 hover:bg-[#faf3eb]/60"
                  }`}
                >
                  Costa Rica
                </button>
              </div>
              <p className="text-xs text-neutral-600 mt-2">{current.subtext}</p>
            </div>

            {/* Quick Query Presets */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium mb-1">
                Consultas Frecuentes
              </span>
              {presets.map((preset, idx) => (
                <a
                  key={idx}
                  href={buildWaHref(preset)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left p-2.5 rounded-lg bg-[#faf3eb] hover:bg-white text-xs text-neutral-800 border border-stone-200 transition-colors flex items-center justify-between gap-2 group"
                >
                  <span className="line-clamp-1">{preset}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-neutral-500 group-hover:text-red-700 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2 border-t border-stone-200">
              <div className="flex gap-2">
                <label htmlFor="wa-custom-query" className="sr-only">
                  Escriba su consulta técnica
                </label>
                <input
                  id="wa-custom-query"
                  type="text"
                  placeholder="Escriba su consulta técnica..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-[#faf3eb] border border-stone-300 text-xs text-neutral-900 placeholder-neutral-500 focus:border-red-600"
                />
                <a
                  href={buildWaHref()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="min-w-10 min-h-10 flex items-center justify-center rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors shrink-0"
                  aria-label="Enviar consulta por WhatsApp"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Cerrar menú de WhatsApp" : "Abrir contacto por WhatsApp"}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white hover:bg-[#faf3eb] text-neutral-900 border border-stone-300 shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-xs font-mono tracking-wider uppercase font-medium"
      >
        <MessageSquare className="w-4 h-4 text-red-600" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Estudio</span>
      </button>
    </div>
  )
}
