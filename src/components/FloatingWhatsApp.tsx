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
        <div className="mb-4 w-[340px] sm:w-[380px] overflow-hidden bg-white dark:bg-stone-950 border border-stone-200 dark:border-stone-800 shadow-2xl animate-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="bg-stone-950 text-white p-5 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-stone-900 border border-stone-700 flex items-center justify-center font-mono text-xs font-semibold tracking-wider text-stone-200">
                01
              </div>
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-widest uppercase text-white">ARQUICONS S.A.S.</h4>
                <p className="text-[10px] font-mono tracking-wider text-stone-400 flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>DIRECCIÓN TÉCNICA EN LÍNEA</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-stone-400 hover:text-white transition-colors"
              aria-label="Cerrar ventana"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Country Tabs */}
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 font-medium mb-2">
                Seleccione Sede Operativa:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCountry("CO")}
                  className={`p-2.5 border text-xs font-mono transition-all flex items-center justify-center gap-1.5 ${
                    selectedCountry === "CO"
                      ? "bg-stone-950 text-white border-stone-950 dark:bg-stone-100 dark:text-stone-950 dark:border-stone-100"
                      : "bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400"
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
                      ? "bg-stone-950 text-white border-stone-950 dark:bg-stone-100 dark:text-stone-950 dark:border-stone-100"
                      : "bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400"
                  }`}
                >
                  <span>🇨🇷</span>
                  <span>Costa Rica</span>
                </button>
              </div>
              <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-2 font-light">{current.subtext}</p>
            </div>

            {/* Quick Query Presets */}
            <div className="space-y-1.5">
              <span className="block text-[10px] font-mono uppercase tracking-widest text-stone-500 font-medium mb-1">
                Consultas Técnicas Frecuentes:
              </span>
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(preset)}
                  className="w-full text-left p-2.5 bg-stone-50 dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-850 text-xs text-stone-800 dark:text-stone-300 border border-stone-200 dark:border-stone-800 transition-colors flex items-center justify-between group"
                >
                  <span className="line-clamp-1 font-light">{preset}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-red-500 flex-shrink-0 transition-colors" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2 border-t border-stone-200 dark:border-stone-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escriba su consulta técnica..."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1 px-3 py-2 bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-950 dark:focus:border-stone-100 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  className="p-2.5 bg-stone-950 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-white dark:text-stone-950 text-white transition-colors"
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
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-stone-950 hover:bg-black dark:bg-stone-100 dark:hover:bg-white text-white dark:text-stone-950 border border-stone-800 dark:border-stone-200 shadow-xl transition-all duration-200 text-xs font-mono tracking-wider uppercase active:scale-98"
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
