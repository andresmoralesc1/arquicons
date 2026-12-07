import * as React from "react"
import { LOCATIONS } from "@/data/arquiconsData"
import { ArrowUpRight, Copy, Check } from "lucide-react"

function CopyItemButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard?.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copiar ${label}`}
      aria-label={`Copiar ${label} al portapapeles`}
      className="inline-flex items-center justify-center gap-1 min-w-9 min-h-9 px-2 rounded-md text-xs font-mono text-neutral-600 hover:text-neutral-950 hover:bg-[#faf3eb] border border-transparent hover:border-stone-200 transition-colors shrink-0"
    >
      {copied ? (
        <span className="text-emerald-700 flex items-center gap-1 font-medium" aria-live="polite">
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Copiado</span>
        </span>
      ) : (
        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
      )}
    </button>
  )
}

export default function LocationsSection() {
  return (
    <section id="sedes" className="py-24 sm:py-32 bg-white border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-14 border-b border-stone-200 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Presencia Binacional
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Sedes Corporativas
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-600 uppercase tracking-widest">
            Colombia y Costa Rica
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {LOCATIONS.map((loc, idx) => (
            <div key={loc.country} className="space-y-6">
              <div className="flex items-baseline justify-between border-b border-stone-200 pb-4">
                <span className="text-2xl font-mono font-normal text-neutral-600 tabular-nums">
                  0{idx + 1} · {loc.country}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                  Operación Regional
                </span>
              </div>

              <div className="space-y-5">
                <h3 className="text-2xl font-light tracking-tight text-neutral-900">
                  {loc.title}
                </h3>

                <dl className="space-y-4 font-mono text-xs text-neutral-700">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-stone-100 pb-3">
                    <dt className="text-neutral-600 uppercase tracking-wider shrink-0">Dirección</dt>
                    <dd className="text-neutral-900 flex items-center justify-between sm:justify-end gap-2 sm:text-right">
                      <span>
                        {loc.address}, {loc.landmark}
                      </span>
                      <CopyItemButton
                        text={`${loc.address}, ${loc.landmark}, ${loc.city}`}
                        label={`dirección de ${loc.country}`}
                      />
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 border-b border-stone-100 pb-3">
                    <dt className="text-neutral-600 uppercase tracking-wider shrink-0">Teléfono</dt>
                    <dd className="text-neutral-900 flex items-center justify-between sm:justify-end gap-2 sm:text-right">
                      <a
                        href={loc.telHref}
                        className="hover:text-red-700 underline decoration-stone-300 underline-offset-4 transition-colors tabular-nums"
                      >
                        {loc.phone}
                      </a>
                      <CopyItemButton text={loc.phone} label={`teléfono de ${loc.country}`} />
                    </dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 border-b border-stone-100 pb-3">
                    <dt className="text-neutral-600 uppercase tracking-wider shrink-0">Horario</dt>
                    <dd className="text-neutral-900 sm:text-right">{loc.hours}</dd>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                    <dt className="text-neutral-600 uppercase tracking-wider shrink-0 sm:pt-2">Correos</dt>
                    <dd className="space-y-1 sm:text-right">
                      {loc.emails.map((email, i) => (
                        <div key={i} className="flex items-center justify-between sm:justify-end gap-2">
                          <a
                            href={`mailto:${email}`}
                            className="text-neutral-900 hover:text-red-700 transition-colors break-all"
                          >
                            {email}
                          </a>
                          <CopyItemButton text={email} label={`correo ${email}`} />
                        </div>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-2">
                <a
                  href={loc.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-700 transition-colors border-b border-neutral-900 hover:border-red-700 pb-1"
                >
                  <span>Abrir Canal WhatsApp {loc.country}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
