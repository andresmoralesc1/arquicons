import * as React from "react"
import { MessageSquare, X, Send, ArrowUpRight } from "lucide-react"

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [selectedCountry, setSelectedCountry] = React.useState<"CO" | "CR">("CO")
  const [customText, setCustomText] = React.useState("")

  const config = {
    CO: {
      phone: "573170784736",
      label: "Colombia (Sede Bogotá)",
      displayPhone: "+57 317 078 4736",
      flag: "🇨🇴",
      subtext: "Atención para Bogotá, Cundinamarca y cobertura nacional.",
    },
    CR: {
      phone: "50671515605",
      label: "Costa Rica (Sede San José)",
      displayPhone: "+506 715 156 05",
      flag: "🇨🇷",
      subtext: "Atención para San José, Escazú y cobertura Centroamérica.",
    },
  }

  const current = config[selectedCountry]

  const handleSend = (text?: string) => {
    const msg = encodeURIComponent(text || customText || "Hola Arquicons, deseo información sobre sus servicios de arquitectura y construcción.")
    window.open(`https://wa.me/${current.phone}?text=${msg}`, "_blank")
    setIsOpen(false)
  }

  const presets = [
    "Deseo cotizar una obra o proyecto nuevo.",
    "Requiero diseño arquitectónico y modelado 3D BIM.",
    "Asesoría en trámite de licencias de construcción.",
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-4 w-[340px] sm:w-[380px] overflow-hidden bg-white border border-stone-200 shadow-2xl animate-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="bg-[#faf3eb] text-neutral-900 p-5 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white border border-stone-200 flex items-center justify-center font-mono text-xs font-semibold tracking-wider text-neutral-900">
                01
              </div>
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-neutral-900">ARQUICONS S.A.S.</h4>
                <p className="text-[10px] font-mono tracking-wider text-neutral-500 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>DIRECCIÓN TÉCNICA EN LÍNEA</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-neutral-500 hover:text-neutral-900 transition-colors"
              aria-label="Cerrar ventana"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Country Tabs */}
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-medium mb-2">
                Seleccione Sede Operativa:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCountry("CO")}
                  className={`p-2.5 border text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${
                    selectedCountry === "CO"
                      ? "bg-[#faf3eb] text-neutral-900 border-red-600 font-semibold"
                      : "bg-white border-stone-200 text-neutral-600 hover:bg-[#faf3eb]/60"
                  }`}
                >
                  <span>🇨🇴</span>
                  <span>Colombia</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCountry("CR")}
                  className={`p-2.5 border text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${
                    selectedCountry === "CR"
                      ? "bg-[#faf3eb] text-neutral-900 border-red-600 font-semibold"
                      : "bg-white border-stone-200 text-neutral-600 hover:bg-[#faf3eb]/60"
                  }`}
                >
                  <span>🇨🇷</span>
                  <span>Costa Rica</span>
                </button>
              </div>
              <p className="text-[11px] text-neutral-500 mt-2 font-light">{current.subtext}</p>
            </div>

            {/* Quick Query Presets */}
            <div className="space-y-1.5">
              <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500 font-medium mb-1">
                Consultas Técnicas Frecuentes:
              </span>
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(preset)}
                  className="w-full text-left p-2.5 bg-[#faf3eb] hover:bg-white text-xs text-neutral-800 border border-stone-200 transition-colors flex items-center justify-between group"
                >
                  <span className="line-clamp-1 font-light">{preset}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-red-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 transition-all duration-200" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2 border-t border-stone-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escriba su consulta técnica..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1 px-3 py-2 bg-[#faf3eb] border border-stone-200 text-xs text-neutral-900 focus:outline-none focus:border-red-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  className="p-2.5 bg-red-600 hover:bg-red-700 text-white transition-colors"
                  aria-label="Enviar mensaje"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-white hover:bg-[#faf3eb] text-neutral-900 border border-stone-300 shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-200 text-xs font-mono tracking-wider uppercase"
        aria-label="Abrir WhatsApp"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <MessageSquare className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Estudio</span>
      </button>
    </div>
  )
}
