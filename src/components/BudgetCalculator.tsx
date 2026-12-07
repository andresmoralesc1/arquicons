import * as React from "react"
import { ArrowRight, Printer, X, Download, Send } from "lucide-react"
import type { QuotePrefill } from "./QuoteSection"

interface SectorRate {
  id: string
  name: string
  quoteSector: string
  baseCopM2: number
  baseUsdM2: number
  description: string
}

const SECTORS: SectorRate[] = [
  {
    id: "residencial-uni",
    name: "Vivienda Unifamiliar",
    quoteSector: "Residencial",
    baseCopM2: 2400000,
    baseUsdM2: 620,
    description: "Casas campestres y residencias privadas con diseño bioclimático.",
  },
  {
    id: "residencial-multi",
    name: "Edificio Multifamiliar",
    quoteSector: "Residencial",
    baseCopM2: 2100000,
    baseUsdM2: 540,
    description: "Complejos habitacionales urbanos y edificios de apartamentos.",
  },
  {
    id: "comercial",
    name: "Comercial y Oficinas",
    quoteSector: "Comercial",
    baseCopM2: 1950000,
    baseUsdM2: 500,
    description: "Sedes corporativas, locales comerciales y consultorios.",
  },
  {
    id: "industrial",
    name: "Bodega Industrial",
    quoteSector: "Industrial",
    baseCopM2: 1450000,
    baseUsdM2: 380,
    description: "Estructuras metálicas de gran luz y pavimentos de alta carga.",
  },
  {
    id: "eds",
    name: "Estación de Servicio (EDS)",
    quoteSector: "EDS",
    baseCopM2: 2800000,
    baseUsdM2: 720,
    description: "Islas de combustible, tanques y marquesinas estructurales.",
  },
]

const FINISH_TIERS = [
  { id: "obra-gris", name: "Obra Gris", multiplier: 0.7, detail: "Cimentación, estructura portante y mampostería." },
  { id: "estandar", name: "Estándar", multiplier: 1.0, detail: "Porcelanato, iluminación LED y carpintería completa." },
  { id: "premium", name: "Premium", multiplier: 1.45, detail: "Mármol, doble vidriado hermético y domótica integrada." },
]

const AREA_PRESETS = [120, 250, 500, 1200]

function areaToBucket(area: number): string {
  if (area < 200) return "Menos de 200 m²"
  if (area <= 500) return "200 - 500 m²"
  if (area <= 2000) return "500 - 2,000 m²"
  if (area <= 5000) return "2,000 - 5,000 m²"
  return "Más de 5,000 m²"
}

function useAnimatedNumber(target: number, duration: number = 350) {
  const [current, setCurrent] = React.useState(target)
  const prevRef = React.useRef(target)

  React.useEffect(() => {
    const startVal = prevRef.current
    const diff = target - startVal
    if (diff === 0) return

    let start: number | null = null
    let rafId: number

    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const nextVal = Math.round(startVal + diff * easeProgress)
      setCurrent(nextVal)

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        prevRef.current = target
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration])

  return current
}

interface BudgetCalculatorProps {
  onRequestQuote?: (prefill: QuotePrefill) => void
}

export default function BudgetCalculator({ onRequestQuote }: BudgetCalculatorProps) {
  const [selectedSector, setSelectedSector] = React.useState<string>(SECTORS[0].id)
  const [areaM2, setAreaM2] = React.useState<number>(250)
  const [finishTier, setFinishTier] = React.useState<string>("estandar")
  const [currency, setCurrency] = React.useState<"COP" | "USD">("COP")
  const [showPdfModal, setShowPdfModal] = React.useState(false)

  const sector = SECTORS.find((s) => s.id === selectedSector) || SECTORS[0]
  const tier = FINISH_TIERS.find((t) => t.id === finishTier) || FINISH_TIERS[1]

  const safeArea = Math.max(50, Math.min(3000, areaM2 || 50))
  const unitRate = currency === "COP" ? sector.baseCopM2 : sector.baseUsdM2
  const totalEstimated = Math.round(safeArea * unitRate * tier.multiplier)
  const animatedTotal = useAnimatedNumber(totalEstimated)

  React.useEffect(() => {
    if (!showPdfModal) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowPdfModal(false)
    }
    const handleAfterPrint = () => {
      document.body.classList.remove("printing-budget-sheet")
    }
    window.addEventListener("keydown", handleEsc)
    window.addEventListener("afterprint", handleAfterPrint)
    return () => {
      document.body.style.overflow = prevOverflow
      document.body.classList.remove("printing-budget-sheet")
      window.removeEventListener("keydown", handleEsc)
      window.removeEventListener("afterprint", handleAfterPrint)
    }
  }, [showPdfModal])

  const breakdown = [
    { label: "Diseño BIM 3D y Arquitectura", percent: 6, amount: animatedTotal * 0.06 },
    { label: "Licencias y Trámites Curaduría", percent: 4, amount: animatedTotal * 0.04 },
    { label: "Cimentación y Estructura Portante", percent: 38, amount: animatedTotal * 0.38 },
    { label: "Instalaciones y Redes Técnicas", percent: 16, amount: animatedTotal * 0.16 },
    { label: "Acabados, Pisos y Fachadas", percent: 26, amount: animatedTotal * 0.26 },
    { label: "Interventoría y Gestión de Obra", percent: 10, amount: animatedTotal * 0.1 },
  ]

  const formatPrice = (val: number) => {
    if (currency === "COP") {
      const millones = (val / 1000000).toFixed(1)
      return `$${millones}M COP`
    }
    return `$${val.toLocaleString("en-US")} USD`
  }

  const handlePrintSheet = () => {
    document.body.classList.add("printing-budget-sheet")
    window.print()
    window.setTimeout(() => {
      document.body.classList.remove("printing-budget-sheet")
    }, 500)
  }

  const waPhone = currency === "COP" ? "573170784736" : "50671515605"
  const waMessage = encodeURIComponent(
    `Hola Arquicons, estimé un proyecto en la calculadora:\n• Sector: ${sector.name}\n• Área: ${safeArea} m²\n• Acabado: ${tier.name}\n• Total Estimado: ${formatPrice(totalEstimated)}\n¿Podríamos revisar este presupuesto con un ingeniero?`,
  )
  const waUrl = `https://wa.me/${waPhone}?text=${waMessage}`

  return (
    <section id="calculadora" className="py-24 sm:py-32 bg-[#faf3eb] border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-14 border-b border-stone-200 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Estimación Paramétrica
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Calculadora de Costos
            </h2>
          </div>

          <div
            role="group"
            aria-label="Seleccionar moneda de estimación"
            className="flex items-center gap-1 font-mono text-xs bg-white border border-stone-200 p-1 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              aria-pressed={currency === "COP"}
              onClick={() => setCurrency("COP")}
              className={`px-3.5 py-2 rounded-md transition-colors whitespace-nowrap ${
                currency === "COP"
                  ? "bg-[#faf3eb] text-neutral-900 font-semibold border border-stone-300"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              COL · COP
            </button>
            <button
              type="button"
              aria-pressed={currency === "USD"}
              onClick={() => setCurrency("USD")}
              className={`px-3.5 py-2 rounded-md transition-colors whitespace-nowrap ${
                currency === "USD"
                  ? "bg-[#faf3eb] text-neutral-900 font-semibold border border-stone-300"
                  : "text-neutral-600 hover:text-neutral-900"
              }`}
            >
              CRI · USD
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Inputs Section */}
          <div className="lg:col-span-6 space-y-8">
            {/* 1. Sector */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-600 font-medium block">
                01. Tipología de Proyecto
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label="Tipología de proyecto">
                {SECTORS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={selectedSector === s.id}
                    onClick={() => setSelectedSector(s.id)}
                    className={`p-3 rounded-lg text-left transition-colors border text-xs flex items-center justify-between gap-2 ${
                      selectedSector === s.id
                        ? "border-red-600 bg-white font-semibold text-neutral-900 shadow-xs"
                        : "border-stone-200 bg-white/70 text-neutral-700 hover:bg-white hover:text-neutral-900"
                    }`}
                  >
                    <span className="block">{s.name}</span>
                    {selectedSector === s.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">{sector.description}</p>
            </div>

            {/* 2. Area slider + direct number input + quick presets */}
            <div className="space-y-3 pt-5 border-t border-stone-200">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="calc-area-range"
                  className="text-xs font-mono uppercase tracking-wider text-neutral-600 font-medium"
                >
                  02. Metros Cuadrados Proyectados
                </label>
                <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-lg px-2.5 py-1">
                  <label htmlFor="calc-area-number" className="sr-only">
                    Ingresar metros cuadrados exactos
                  </label>
                  <input
                    id="calc-area-number"
                    type="number"
                    min={50}
                    max={3000}
                    step={10}
                    value={areaM2}
                    onChange={(e) => {
                      const val = Number(e.target.value)
                      if (!Number.isNaN(val)) setAreaM2(Math.max(0, Math.min(3000, val)))
                    }}
                    onBlur={() => setAreaM2(safeArea)}
                    className="w-16 text-right font-mono text-base font-medium text-neutral-900 tabular-nums bg-transparent focus:outline-none"
                  />
                  <span className="text-xs font-mono text-neutral-600">m²</span>
                </div>
              </div>

              <input
                id="calc-area-range"
                type="range"
                min={50}
                max={3000}
                step={10}
                value={safeArea}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full accent-red-600 cursor-pointer h-2 bg-white border border-stone-200 rounded-lg"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-[11px] font-mono text-neutral-600">Atajos:</span>
                <div className="flex flex-wrap gap-1.5">
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaM2(preset)}
                      className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors tabular-nums ${
                        safeArea === preset
                          ? "bg-neutral-900 text-white border-neutral-900"
                          : "bg-white text-neutral-700 border-stone-200 hover:border-stone-400"
                      }`}
                    >
                      {preset.toLocaleString("es-CO")} m²
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Finishes */}
            <div className="space-y-3 pt-5 border-t border-stone-200">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-600 font-medium block">
                03. Nivel de Acabados
              </span>
              <div className="grid grid-cols-3 gap-2" role="group" aria-label="Nivel de acabados">
                {FINISH_TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={finishTier === t.id}
                    onClick={() => setFinishTier(t.id)}
                    className={`p-3 rounded-lg text-left transition-colors border text-xs flex items-center justify-between gap-1.5 ${
                      finishTier === t.id
                        ? "border-red-600 bg-white font-semibold text-neutral-900 shadow-xs"
                        : "border-stone-200 bg-white/70 text-neutral-700 hover:bg-white hover:text-neutral-900"
                    }`}
                  >
                    <span className="block truncate">{t.name}</span>
                    {finishTier === t.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed">{tier.detail}</p>
            </div>
          </div>

          {/* Results Architectural Ledger */}
          <div className="lg:col-span-6 space-y-6 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-xs">
            <div className="space-y-1">
              <span className="text-xs font-mono text-neutral-600 uppercase tracking-widest block">
                Total Estimado de Obra
              </span>
              <div className="text-4xl sm:text-5xl font-mono font-light text-neutral-900 tracking-tight tabular-nums">
                {formatPrice(animatedTotal)}
              </div>
              <p className="text-xs font-mono text-neutral-600 pt-1 tabular-nums">
                Valor unitario: {formatPrice(Math.round(animatedTotal / safeArea))}/m² · {tier.name}
              </p>
            </div>

            <div className="border-t border-stone-200 pt-4 space-y-2.5 font-mono text-xs">
              {breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-baseline text-neutral-700 gap-3">
                  <span className="truncate">
                    0{idx + 1}. {item.label}{" "}
                    <span className="text-neutral-500">({item.percent}%)</span>
                  </span>
                  <span className="font-semibold text-neutral-900 shrink-0 tabular-nums">
                    {formatPrice(Math.round(item.amount))}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-stone-200 space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
                >
                  <span>Validar por WhatsApp</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setShowPdfModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#faf3eb] hover:bg-stone-100 border border-stone-300 text-neutral-900 text-xs font-mono uppercase tracking-wider font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ficha PDF</span>
                </button>
              </div>

              {onRequestQuote && (
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote({
                      sector: sector.quoteSector,
                      area: areaToBucket(safeArea),
                      country: currency === "COP" ? "Colombia" : "Costa Rica",
                      message: `Estimación desde calculadora: ${sector.name}, ${safeArea} m², acabados ${tier.name} (${formatPrice(totalEstimated)}).`,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-stone-200 hover:border-neutral-900 text-neutral-700 hover:text-neutral-950 text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pasar cálculo al formulario de ingeniería</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Printable Technical Sheet Modal */}
      {showPdfModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="budget-sheet-title"
          onClick={() => setShowPdfModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm"
        >
          <div
            id="printable-budget-sheet"
            onClick={(e) => e.stopPropagation()}
            className="arq-pop relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6"
          >
            <button
              type="button"
              onClick={() => setShowPdfModal(false)}
              aria-label="Cerrar ficha técnica"
              className="print:hidden absolute top-4 right-4 min-w-10 min-h-10 flex items-center justify-center rounded-lg text-neutral-600 hover:text-neutral-950 hover:bg-[#faf3eb] transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="border-b border-stone-200 pb-4 pr-10">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <div>
                  <h3 id="budget-sheet-title" className="font-mono font-semibold text-lg tracking-tight">
                    ARQUICONS S.A.S.
                  </h3>
                  <p className="text-xs text-neutral-600 font-mono">Ficha Técnica Paramétrica de Obra</p>
                </div>
                <span className="text-xs font-mono text-neutral-600 tabular-nums">
                  {new Date().toLocaleDateString("es-CO")}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono border-b border-stone-200 pb-4">
              <div>
                <span className="text-neutral-600 block">SECTOR</span>
                <span className="font-semibold text-neutral-900">{sector.name}</span>
              </div>
              <div>
                <span className="text-neutral-600 block">ÁREA</span>
                <span className="font-semibold text-neutral-900 tabular-nums">{safeArea} m²</span>
              </div>
              <div>
                <span className="text-neutral-600 block">ACABADO</span>
                <span className="font-semibold text-neutral-900">{tier.name}</span>
              </div>
              <div>
                <span className="text-neutral-600 block">TOTAL</span>
                <span className="font-semibold text-red-700 tabular-nums">{formatPrice(totalEstimated)}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between gap-4 py-1.5 border-b border-stone-100">
                  <span className="text-neutral-700">
                    {item.label} ({item.percent}%)
                  </span>
                  <span className="font-semibold text-neutral-900 tabular-nums shrink-0">
                    {formatPrice(Math.round(item.amount))}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11px] font-mono text-neutral-600 leading-relaxed">
              * Estimación paramétrica de referencia. El presupuesto definitivo se ajusta tras levantamiento topográfico, estudio geotécnico y modelado BIM 3D.
            </p>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-2">
              <span className="text-xs font-mono text-neutral-600">
                Bogotá D.C. · San José · contacto@arquicons.co
              </span>
              <button
                type="button"
                onClick={handlePrintSheet}
                className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Imprimir / Guardar PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
