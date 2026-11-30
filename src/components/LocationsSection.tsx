import * as React from "react"
import { LOCATIONS } from "@/data/arquiconsData"
import { ArrowUpRight, Copy, Check } from "lucide-react"

function CopyItemButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copiar ${label}`}
      className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
    >
      {copied ? (
        <span className="text-emerald-500 flex items-center gap-1">
          <Check className="w-3 h-3" />
          <span>Copiado</span>
        </span>
      ) : (
        <Copy className="w-3 h-3 opacity-60 hover:opacity-100" />
      )}
    </button>
  )
}

export default function LocationsSection() {
  return (
    <section id="sedes" className="py-28 sm:py-36 bg-[#faf9f6] dark:bg-[#0c0a09] border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-16 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 dark:text-red-500 font-medium">
              Presencia Binacional
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-neutral-100 mt-2">
              Sedes Corporativas
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
            Colombia & Costa Rica
          </p>
        </div>

        {/* Minimalist 2-Column Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {LOCATIONS.map((loc, idx) => (
            <div key={loc.country} className="space-y-6">
              <div className="flex items-baseline justify-between border-b border-neutral-200/80 dark:border-neutral-800/80 pb-4">
                <span className="text-2xl font-mono font-light text-neutral-400">
                  0{idx + 1} / {loc.flag}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                  Operación {loc.country}
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-light tracking-tight text-neutral-900 dark:text-neutral-100">
                  {loc.title}
                </h3>

                <div className="space-y-3 font-mono text-xs text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-neutral-400">Dirección:</span>
                    <span className="text-neutral-900 dark:text-neutral-200 text-right flex items-center gap-2">
                      {loc.address}, {loc.landmark}
                      <CopyItemButton text={`${loc.address}, ${loc.landmark}, ${loc.city}`} label="dirección" />
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-neutral-400">Teléfono:</span>
                    <span className="text-neutral-900 dark:text-neutral-200 text-right flex items-center gap-2">
                      {loc.phone}
                      <CopyItemButton text={loc.phone} label="teléfono" />
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-neutral-400">Horario:</span>
                    <span className="text-neutral-900 dark:text-neutral-200 text-right">
                      {loc.hours}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 pt-1">
                    <span className="text-neutral-400">Correos:</span>
                    <div className="text-right space-y-1">
                      {loc.emails.map((email, i) => (
                        <div key={i} className="flex items-center justify-end gap-2">
                          <a href={`mailto:${email}`} className="text-neutral-900 dark:text-neutral-200 hover:text-red-600 transition-colors">
                            {email}
                          </a>
                          <CopyItemButton text={email} label="correo" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={loc.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 dark:text-white hover:text-red-600 dark:hover:text-red-500 transition-colors border-b border-neutral-900 dark:border-white pb-1"
                >
                  <span>Abrir Canal WhatsApp {loc.country}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
