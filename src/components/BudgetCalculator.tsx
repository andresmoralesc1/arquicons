import * as React from "react"
import { ArrowRight, Printer, X, Download } from "lucide-react"

interface SectorRate {
  id: string
  name: string
  baseCopM2: number
  baseUsdM2: number
  description: string
}

const SECTORS: SectorRate[] = [
  {
    id: "residencial-uni",
    name: "Vivienda Unifamiliar",
    baseCopM2: 2400000,
    baseUsdM2: 620,
    description: "Casas campestres y residencias privadas con diseño bioclimático.",
  },
  {
    id: "residencial-multi",
    name: "Edificio Multifamiliar",
    baseCopM2: 2100000,
    baseUsdM2: 540,
    description: "Complejos habitacionales urbanos y apartamentos.",
  },
  {
    id: "comercial",
    name: "Comercial & Oficinas",
    baseCopM2: 1950000,
    baseUsdM2: 500,
    description: "Sedes corporativas, locales comerciales y consultorios.",
  },
  {
    id: "industrial",
    name: "Bodega Industrial",
    baseCopM2: 1450000,
    baseUsdM2: 380,
    description: "Estructuras metálicas de gran luz y pavimentos de alta carga.",
  },
  {
    id: "eds",
    name: "Estación de Servicio (EDS)",
    baseCopM2: 2800000,
    baseUsdM2: 720,
    description: "Islas de combustible, tanques y marquesinas estructurales.",
  },
]

const FINISH_TIERS = [
  { id: "obra-gris", name: "Obra Gris", multiplier: 0.7, detail: "Cimentación, estructura y mampostería." },
  { id: "estandar", name: "Estándar", multiplier: 1.0, detail: "Porcelanato, iluminación y carpintería completa." },
  { id: "premium", name: "Premium", multiplier: 1.45, detail: "Mármol, doble vidriado hermético y domótica." },
]

function useAnimatedNumber(target: number, duration: number = 400) {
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

export default function BudgetCalculator() {
  const [selectedSector, setSelectedSector] = React.useState<string>(SECTORS[0].id)
  const [areaM2, setAreaM2] = React.useState<number>(250)
  const [finishTier, setFinishTier] = React.useState<string>("estandar")
  const [currency, setCurrency] = React.useState<"COP" | "USD">("COP")
  const [showPdfModal, setShowPdfModal] = React.useState(false)

  const sector = SECTORS.find((s) => s.id === selectedSector) || SECTORS[0]
  const tier = FINISH_TIERS.find((t) => t.id === finishTier) || FINISH_TIERS[1]

  const unitRate = currency === "COP" ? sector.baseCopM2 : sector.baseUsdM2
  const totalEstimated = Math.round(areaM2 * unitRate * tier.multiplier)
  const animatedTotal = useAnimatedNumber(totalEstimated)

  // Cost breakdown
  const breakdown = [
    { label: "Diseño BIM 3D & Arquitectura", percent: 6, amount: animatedTotal * 0.06 },
    { label: "Licencias & Trámites Curaduría", percent: 4, amount: animatedTotal * 0.04 },
    { label: "Cimentación & Estructura Portante", percent: 38, amount: animatedTotal * 0.38 },
    { label: "Instalaciones & Redes Técnicas", percent: 16, amount: animatedTotal * 0.16 },
    { label: "Acabados, Pisos & Fachadas", percent: 26, amount: animatedTotal * 0.26 },
    { label: "Interventoría & Gestión de Obra", percent: 10, amount: animatedTotal * 0.1 },
  ]

  const formatPrice = (val: number) => {
    if (currency === "COP") {
      const millones = (val / 1000000).toFixed(1)
      return `$${millones}M COP`
    }
    return `$${val.toLocaleString("en-US")} USD`
  }

  // Pre-formatted WhatsApp message
  const waPhone = currency === "COP" ? "573170784736" : "50671515605"
  const waMessage = encodeURIComponent(
    `Hola Arquicons, estimé un proyecto en la calculadora:\n• Sector: ${sector.name}\n• Área: ${areaM2} m²\n• Acabado: ${tier.name}\n• Total Estimado: ${formatPrice(totalEstimated)}\n¿Podríamos revisar este presupuesto con un ingeniero?`
  )
  const waUrl = `https://wa.me/${waPhone}?text=${waMessage}`

  return (
    <section id="calculadora" className="py-28 sm:py-36 bg-[#faf9f6] dark:bg-[#0c0a09] border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-16 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 dark:text-red-500 font-medium">
              Estimación Paramétrica
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-neutral-100 mt-2">
              Calculadora de Costos
            </h2>
          </div>

          {/* Currency switch */}
          <div className="flex items-center gap-1 font-mono text-xs border border-neutral-200 dark:border-neutral-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setCurrency("COP")}
              className={`px-3 py-1 rounded transition-colors ${
                currency === "COP"
                  ? "bg-neutral-900 dark:bg-white text-white dark:text-black font-semibold"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              🇨🇴 COP
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`px-3 py-1 rounded transition-colors ${
                currency === "USD"
                  ? "bg-neutral-900 dark:bg-white text-white dark:text-black font-semibold"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              🇨🇷 USD
            </button>
          </div>
        </div>

        {/* Minimalist Ledger Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Inputs Section */}
          <div className="lg:col-span-6 space-y-8">
            {/* 1. Sector */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                01. Tipología de Proyecto
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SECTORS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSector(s.id)}
                    className={`p-3 rounded-lg text-left transition-all border text-xs ${
                      selectedSector === s.id
                        ? "border-neutral-900 dark:border-white bg-white dark:bg-neutral-900 font-medium text-neutral-900 dark:text-white"
                        : "border-transparent bg-neutral-100/70 dark:bg-neutral-900/40 text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    <span className="block font-medium">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Area slider */}
            <div className="space-y-3 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                  02. Metros Cuadrados Proyectados
                </span>
                <span className="text-2xl font-mono font-light text-neutral-900 dark:text-white">
                  {areaM2} <span className="text-sm font-normal text-neutral-400">m²</span>
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={3000}
                step={10}
                value={areaM2}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                className="w-full accent-neutral-900 dark:accent-white cursor-pointer h-1 bg-neutral-200 dark:bg-neutral-800 rounded"
              />
            </div>

            {/* 3. Finishes */}
            <div className="space-y-3 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                03. Nivel de Acabados
              </span>
              <div className="grid grid-cols-3 gap-2">
                {FINISH_TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setFinishTier(t.id)}
                    className={`p-3 rounded-lg text-left transition-all border text-xs ${
                      finishTier === t.id
                        ? "border-neutral-900 dark:border-white bg-white dark:bg-neutral-900 font-medium text-neutral-900 dark:text-white"
                        : "border-transparent bg-neutral-100/70 dark:bg-neutral-900/40 text-neutral-500 hover:text-neutral-900"
                    }`}
                  >
                    <span className="block font-medium">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Architectural Ledger */}
          <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-neutral-200/80 dark:lg:border-neutral-800/80 lg:pl-12">
            <div className="space-y-1">
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest block">
                Total Estimado de Obra
              </span>
              <div className="text-4xl sm:text-5xl font-mono font-light text-neutral-900 dark:text-white tracking-tight">
                {formatPrice(animatedTotal)}
              </div>
              <p className="text-xs font-mono text-neutral-500 pt-1">
                Unitario: {formatPrice(Math.round(animatedTotal / areaM2))}/m²
              </p>
            </div>

            {/* Clean Breakdown List */}
            <div className="border-t border-neutral-200/80 dark:border-neutral-800/80 pt-4 space-y-2.5 font-mono text-xs">
              {breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-baseline text-neutral-600 dark:text-neutral-400">
                  <span className="truncate pr-2">
                    0{idx + 1}. {item.label}
                  </span>
                  <span className="font-medium text-neutral-900 dark:text-white flex-shrink-0">
                    {formatPrice(Math.round(item.amount))}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col sm:flex-row gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-neutral-800 text-xs font-mono uppercase tracking-wider font-medium transition-all"
              >
                <span>Validar por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setShowPdfModal(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Ficha PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Minimalist Printable PDF Sheet Modal */}
      {showPdfModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white text-neutral-900 rounded-2xl p-8 border border-neutral-200 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
            <button
              type="button"
              onClick={() => setShowPdfModal(false)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-neutral-200 pb-4">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-mono font-medium text-lg tracking-tight">ARQUICONS S.A.S.</h3>
                  <p className="text-xs text-neutral-500 font-mono">Ficha Técnica Paramétrica</p>
                </div>
                <span className="text-xs font-mono text-neutral-400">{new Date().toLocaleDateString("es-CO")}</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs font-mono border-b border-neutral-200 pb-4">
              <div>
                <span className="text-neutral-400 block">SECTOR</span>
                <span className="font-medium">{sector.name}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">ÁREA</span>
                <span className="font-medium">{areaM2} m²</span>
              </div>
              <div>
                <span className="text-neutral-400 block">ACABADO</span>
                <span className="font-medium">{tier.name}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">TOTAL</span>
                <span className="font-medium text-red-600">{formatPrice(totalEstimated)}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs font-mono">
              {breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-neutral-100">
                  <span className="text-neutral-600">{item.label}</span>
                  <span className="font-medium">{formatPrice(Math.round(item.amount))}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4">
              <span className="text-[11px] font-mono text-neutral-400">Bogotá • San José</span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-neutral-900 text-white text-xs font-mono uppercase"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir / Guardar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
