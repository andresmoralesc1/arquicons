import * as React from "react"
import { Eye, ArrowRight } from "lucide-react"

interface ComparisonProject {
  id: string
  title: string
  location: string
  renderImage: string
  realImage: string
  renderLabel: string
  realLabel: string
  description: string
  fidelity: string
}

const COMPARISONS: ComparisonProject[] = [
  {
    id: "residencia-jamundi",
    title: "Residencia Campestre",
    location: "Jamundí, Valle",
    renderImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    realImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Simulación BIM 3D",
    realLabel: "Obra Real Entregada",
    description: "Visualización volumétrica con estudios solares previos versus construcción final con carpintería bioclimática y piscina desbordante.",
    fidelity: "99.8%",
  },
  {
    id: "torre-corporativa",
    title: "Edificio Corporativo",
    location: "Bogotá D.C.",
    renderImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    realImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Modelo Paramétrico",
    realLabel: "Fachada Terminada",
    description: "Modelado paramétrico de fachada termoacústica y modulación interior de plantas libres de oficinas corporativas.",
    fidelity: "99.4%",
  },
  {
    id: "bodega-logistica",
    title: "Centro Logístico Industrial",
    location: "Buenaventura",
    renderImage: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    realImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    renderLabel: "Ingeniería Estructural",
    realLabel: "Nave en Operación",
    description: "Cálculo estructural de luces de 40 metros sin columnas intermedias y verificación de cargas para puentes grúa.",
    fidelity: "100%",
  },
]

export default function RenderVsRealSlider() {
  const [activeProjectIdx, setActiveProjectIdx] = React.useState(0)
  const [sliderPosition, setSliderPosition] = React.useState(50)
  const [isDragging, setIsDragging] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  const activeProject = COMPARISONS[activeProjectIdx]

  const handleMove = React.useCallback(
    (clientX: number) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
      const percent = Math.max(5, Math.min(95, (x / rect.width) * 100))
      setSliderPosition(percent)
    },
    []
  )

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true)
    handleMove(e.clientX)
  }

  React.useEffect(() => {
    if (!isDragging) return

    const onPointerMove = (e: PointerEvent) => {
      handleMove(e.clientX)
    }

    const onPointerUp = () => {
      setIsDragging(false)
    }

    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)

    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
    }
  }, [isDragging, handleMove])

  return (
    <section id="comparador-3d" className="py-28 sm:py-36 bg-[#faf3eb] text-neutral-900 border-t border-stone-200/70 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-stone-200/80 pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 font-medium">
              Fidelidad Constructiva
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Render 3D vs. Obra Real
            </h2>
          </div>

          {/* Minimalist Tab Selector */}
          <div className="flex flex-wrap gap-1 font-mono text-xs">
            {COMPARISONS.map((comp, idx) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => {
                  setActiveProjectIdx(idx)
                  setSliderPosition(50)
                }}
                className={`px-4 py-2 rounded-lg transition-all border active:scale-95 ${
                  activeProjectIdx === idx
                    ? "bg-white text-neutral-900 border-stone-200 shadow-xs font-medium"
                    : "border-transparent text-neutral-500 hover:bg-white/60 hover:text-neutral-900"
                }`}
              >
                0{idx + 1}. {comp.title}
              </button>
            ))}
          </div>
        </div>

        {/* Minimalist Comparison Viewer */}
        <div className="max-w-5xl mx-auto space-y-6">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl border border-stone-200 shadow-sm cursor-ew-resize select-none bg-white [container-type:inline-size]"
          >
            {/* Background Layer: Real Built Construction */}
            <img
              src={activeProject.realImage}
              alt="Obra real construida"
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />

            {/* Foreground Layer: 3D Render (Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={activeProject.renderImage}
                alt="Render 3D fotorrealista"
                className="absolute inset-0 w-[100cqw] h-full object-cover max-w-none"
                draggable={false}
              />

              {/* Minimal Left Badge */}
              <div className="absolute top-5 left-5 z-20">
                <span className="px-3 py-1 rounded-md bg-white/90 backdrop-blur-sm text-neutral-900 text-[11px] font-mono tracking-wider uppercase border border-stone-200/80 shadow-xs">
                  {activeProject.renderLabel}
                </span>
              </div>
            </div>

            {/* Minimal Right Badge */}
            <div className="absolute top-5 right-5 z-20">
              <span className="px-3 py-1 rounded-md bg-white/90 backdrop-blur-sm text-neutral-900 text-[11px] font-mono tracking-wider uppercase border border-stone-200/80 shadow-xs">
                {activeProject.realLabel}
              </span>
            </div>

            {/* Divider Line & Subtle Minimalist Handle */}
            <div
              className="absolute top-0 bottom-0 z-30 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-px h-full bg-white/90" />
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
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-neutral-900 border border-stone-200 shadow-lg flex items-center justify-center font-mono text-xs pointer-events-auto hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all cursor-grab active:cursor-grabbing ${isDragging ? "scale-110 ring-4 ring-red-600/20 border-red-500" : ""}`}
              >
                ↔
              </div>
            </div>

            {/* Minimalist Bottom Bar */}
            <div className="absolute bottom-4 inset-x-5 z-20 pointer-events-none flex items-center justify-between text-[11px] font-mono text-neutral-700">
              <span className="bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded border border-stone-200/70">Desliza para contrastar precisión</span>
              <span className="bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded border border-stone-200/70 text-neutral-900 font-medium">Fidelidad: {activeProject.fidelity}</span>
            </div>
          </div>

          {/* Minimalist Editorial Description */}
          <div key={activeProject.id} className="arq-fade-up flex flex-col sm:flex-row items-baseline justify-between gap-4 pt-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                <Eye className="w-3.5 h-3.5 text-red-600" />
                <span>{activeProject.location}</span>
              </div>
              <p className="text-sm text-neutral-600 font-light max-w-2xl leading-relaxed">
                {activeProject.description}
              </p>
            </div>

            <a
              href="#cotizar"
              className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-900 hover:text-red-600 transition-colors"
            >
              <span>Consultar Proyecto Similar</span>
              <ArrowRight className="w-3 h-3 text-red-600 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
