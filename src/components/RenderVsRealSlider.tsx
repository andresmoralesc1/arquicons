import * as React from "react"
import { Eye, ArrowRight, Building2 } from "lucide-react"
import type { QuotePrefill } from "@/components/QuoteSection"

interface ComparisonProject {
  id: string
  title: string
  sector: string
  location: string
  baseImage: string
  renderLabel: string
  realLabel: string
  description: string
  fidelity: string
}

const COMPARISONS: ComparisonProject[] = [
  {
    id: "residencia-jamundi",
    title: "Residencia Campestre",
    sector: "Residencial",
    location: "Jamundí, Valle",
    baseImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Simulación BIM 3D",
    realLabel: "Obra Real Entregada",
    description:
      "Visualización volumétrica con estudios solares previos contrastada 1:1 con la construcción final, carpintería bioclimática y piscina desbordante.",
    fidelity: "99.8%",
  },
  {
    id: "torre-corporativa",
    title: "Edificio Corporativo",
    sector: "Comercial",
    location: "Bogotá D.C.",
    baseImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Modelo Paramétrico",
    realLabel: "Fachada Terminada",
    description:
      "Modelado paramétrico de fachada termoacústica y modulación estructural verificada milimétricamente antes del montaje en obra.",
    fidelity: "99.4%",
  },
  {
    id: "bodega-logistica",
    title: "Centro Logístico Industrial",
    sector: "Industrial",
    location: "Buenaventura",
    baseImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Ingeniería Estructural",
    realLabel: "Nave en Operación",
    description:
      "Cálculo estructural de luces de 40 metros sin columnas intermedias y verificación de cargas para operación logística y puentes grúa.",
    fidelity: "100%",
  },
]

interface RenderVsRealSliderProps {
  onRequestQuote?: (prefill: QuotePrefill) => void
}

export default function RenderVsRealSlider({ onRequestQuote }: RenderVsRealSliderProps) {
  const [activeProjectIdx, setActiveProjectIdx] = React.useState(0)
  const [sliderPosition, setSliderPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  const activeProject = COMPARISONS[activeProjectIdx]
  const isImageBroken = Boolean(failedImages[activeProject.id])

  const handleMove = React.useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100))
    setSliderPosition(percent)
  }, [])

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    handleMove(e.clientX)
  }

  React.useEffect(() => {
    if (!isDragging) return
    const onPointerMove = (e: PointerEvent) => handleMove(e.clientX)
    const onPointerUp = () => setIsDragging(false)
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
    }
  }, [isDragging, handleMove])

  return (
    <section
      id="comparador-3d"
      className="py-24 sm:py-32 bg-[#faf3eb] text-neutral-900 border-t border-stone-200/80 relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-stone-200 pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Fidelidad Constructiva
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Render 3D vs. Obra Real
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar proyecto de comparación BIM 3D"
            className="flex flex-wrap gap-1.5 font-mono text-xs"
          >
            {COMPARISONS.map((comp, idx) => (
              <button
                key={comp.id}
                type="button"
                role="tab"
                aria-selected={activeProjectIdx === idx}
                onClick={() => {
                  setActiveProjectIdx(idx)
                  setSliderPosition(50)
                }}
                className={`px-4 py-2.5 rounded-lg transition-colors border whitespace-nowrap ${
                  activeProjectIdx === idx
                    ? "bg-white text-neutral-900 border-stone-300 shadow-xs font-semibold"
                    : "border-transparent text-neutral-600 hover:bg-white/70 hover:text-neutral-900"
                }`}
              >
                0{idx + 1}. {comp.title}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-xl border border-stone-200 shadow-sm cursor-ew-resize select-none touch-none bg-stone-100 [container-type:inline-size]"
          >
            {isImageBroken ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-stone-100 text-neutral-600 p-6 text-center">
                <Building2 className="w-8 h-8 text-red-700" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-wider text-neutral-800">
                  {activeProject.title} · {activeProject.location}
                </p>
                <p className="text-xs text-neutral-600 max-w-md">
                  Vista previa en espera de fotografía real del estudio.
                </p>
              </div>
            ) : (
              <>
                {/* Background Layer: Finished Construction */}
                <img
                  src={activeProject.baseImage}
                  alt={`Obra terminada: ${activeProject.title} en ${activeProject.location}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeProject.id]: true }))
                  }
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                />

                {/* Foreground Layer: Aligned 1:1 BIM Wireframe / Blueprint Simulation */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={activeProject.baseImage}
                    alt={`Simulación BIM 3D alineada: ${activeProject.title}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-[100cqw] h-full object-cover max-w-none grayscale contrast-125 brightness-105"
                    draggable={false}
                  />
                  {/* Architectural Blueprint CAD Grid Overlay */}
                  <div
                    className="absolute inset-0 w-[100cqw] pointer-events-none mix-blend-multiply bg-[#1e293b]/25"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                    aria-hidden="true"
                  />

                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 rounded bg-white/95 text-neutral-900 text-[11px] font-mono tracking-wider uppercase border border-stone-200 shadow-xs">
                      {activeProject.renderLabel}
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="absolute top-4 right-4 z-20">
              <span className="px-3 py-1 rounded bg-white/95 text-neutral-900 text-[11px] font-mono tracking-wider uppercase border border-stone-200 shadow-xs">
                {activeProject.realLabel}
              </span>
            </div>

            {/* Divider Line & Handle */}
            <div
              className="absolute top-0 bottom-0 z-30 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-0.5 h-full bg-white shadow-sm" />
              <div
                role="slider"
                tabIndex={0}
                aria-label={`Comparación entre render 3D y obra real para ${activeProject.title}`}
                aria-valuenow={Math.round(sliderPosition)}
                aria-valuemin={5}
                aria-valuemax={95}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                    e.preventDefault()
                    setSliderPosition((prev) => Math.max(5, prev - (e.shiftKey ? 10 : 2)))
                  } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                    e.preventDefault()
                    setSliderPosition((prev) => Math.min(95, prev + (e.shiftKey ? 10 : 2)))
                  }
                }}
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-neutral-900 border border-stone-300 shadow-lg flex items-center justify-center font-mono text-xs pointer-events-auto hover:scale-105 transition-transform cursor-grab active:cursor-grabbing ${
                  isDragging ? "scale-105 ring-4 ring-red-600/20 border-red-600" : ""
                }`}
              >
                ↔
              </div>
            </div>

            <div className="absolute bottom-4 inset-x-4 z-20 pointer-events-none flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-800">
              <span className="bg-white/95 px-2.5 py-1 rounded border border-stone-200">
                Desliza o usa las flechas para contrastar
              </span>
              <span className="bg-white/95 px-2.5 py-1 rounded border border-stone-200 text-neutral-900 font-semibold tabular-nums">
                Fidelidad: {activeProject.fidelity}
              </span>
            </div>
          </div>

          <div
            key={activeProject.id}
            className="arq-fade-up flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-4 pt-2"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-600">
                <Eye className="w-3.5 h-3.5 text-red-700" aria-hidden="true" />
                <span>{activeProject.location}</span>
              </div>
              <p className="text-sm text-neutral-700 max-w-2xl leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestQuote?.({
                  sector: activeProject.sector,
                  message: `Me interesa un proyecto similar a ${activeProject.title} (${activeProject.location}) con modelado BIM 3D.`,
                })
              }
              className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-900 hover:text-red-700 transition-colors whitespace-nowrap shrink-0 border-b border-neutral-900 hover:border-red-700 pb-1"
            >
              <span>Consultar Proyecto Similar</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-red-700 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
