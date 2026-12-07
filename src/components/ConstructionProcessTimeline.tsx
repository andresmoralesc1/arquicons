import * as React from "react"
import { ArrowRight } from "lucide-react"
import type { QuotePrefill } from "@/components/QuoteSection"

interface ProcessStep {
  number: string
  title: string
  subtitle: string
  duration: string
  deliverables: string[]
  description: string
  highlights: string
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Topografía y Geotecnia",
    subtitle: "Estudio de Suelos",
    duration: "2 a 3 semanas",
    deliverables: [
      "Levantamiento topográfico digital láser",
      "Estudio de suelos y capacidad portante",
      "Revisión normativa de POT",
      "Disponibilidad de servicios públicos",
    ],
    description:
      "Analizamos las características físicas y geotécnicas del terreno para determinar la cimentación óptima y asegurar la estabilidad de la estructura.",
    highlights: "Evita asentamientos futuros y sobrecostos en excavaciones.",
  },
  {
    number: "02",
    title: "Modelado BIM 3D y Estructura",
    subtitle: "Diseño e Ingeniería",
    duration: "4 a 6 semanas",
    deliverables: [
      "Renders fotorrealistas en 3D de alta definición",
      "Planos arquitectónicos de plantas, cortes y fachadas",
      "Cálculo estructural bajo NSR-10 / Código Sísmico CR",
      "Diseño de redes hidrosanitarias y eléctricas",
    ],
    description:
      "Proyectamos el edificio de manera virtual en 3D para evaluar la iluminación, confort térmico, funcionalidad y cuantificar el 100% de los materiales.",
    highlights: "Aprobación visual total del cliente antes de iniciar obra.",
  },
  {
    number: "03",
    title: "Licenciamiento y Permisos",
    subtitle: "Curaduría / Municipalidad",
    duration: "4 a 8 semanas",
    deliverables: [
      "Radicación legal ante Curaduría Urbana o Municipal",
      "Memorias de cálculo y estudio geotécnico firmado",
      "Plan de Manejo Ambiental y de Tráfico (PMT)",
      "Obtención y ejecutoria de Licencia de Construcción",
    ],
    description:
      "Nuestro equipo jurídico y de arquitectura gestiona los trámites normativos para que la inversión cumpla al 100% las exigencias de ley.",
    highlights: "Tranquilidad jurídica y blindaje contra multas o suspensiones.",
  },
  {
    number: "04",
    title: "Cimentación y Estructura",
    subtitle: "Lean Construction",
    duration: "Según escala de obra",
    deliverables: [
      "Excavación y cimentación profunda / zapatas / pilotes",
      "Estructura de concreto reforzado o perfiles metálicos",
      "Fundición de losas de entrepiso y cubierta",
      "Ensayos de resistencia a compresión en laboratorio",
    ],
    description:
      "Construcción por fases sincronizadas bajo estándares de seguridad industrial, reduciendo mermas de material y optimizando los tiempos de fraguado.",
    highlights: "Supervisión diaria por ingenieros residentes e interventores.",
  },
  {
    number: "05",
    title: "Redes y Acabados de Autor",
    subtitle: "Instalaciones y Detalle",
    duration: "6 a 12 semanas",
    deliverables: [
      "Instalaciones eléctricas y cableado estructurado",
      "Redes hidrosanitarias, presión hidroneumática y gas",
      "Instalación de pisos en porcelanato y mármol",
      "Carpintería en madera, aluminio y vidrio templado",
    ],
    description:
      "Instalación rigurosa de cada elemento estético y funcional garantizando acabados impecables, juntas perfectas y confort acústico.",
    highlights: "Materiales certificados de primera calidad probada.",
  },
  {
    number: "06",
    title: "Pruebas y Entrega de Llaves",
    subtitle: "Garantía Postventa",
    duration: "1 a 2 semanas",
    deliverables: [
      "Pruebas de estanqueidad, presión y puesta en marcha",
      "Manual de uso y planos as-built definitivos",
      "Acta formal de recibo a satisfacción",
      "Póliza de estabilidad de obra y garantía postventa",
    ],
    description:
      "Revisión exhaustiva punto por punto junto al cliente antes de la entrega final de llaves, con respaldo postventa y soporte continuo.",
    highlights: "Compromiso de durabilidad y acompañamiento garantizado.",
  },
]

interface ConstructionProcessTimelineProps {
  onRequestQuote?: (prefill: QuotePrefill) => void
}

export default function ConstructionProcessTimeline({
  onRequestQuote,
}: ConstructionProcessTimelineProps) {
  const [activeStepIdx, setActiveStepIdx] = React.useState(0)
  const currentStep = STEPS[activeStepIdx]

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      setActiveStepIdx((idx + 1) % STEPS.length)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      setActiveStepIdx((idx - 1 + STEPS.length) % STEPS.length)
    }
  }

  return (
    <section id="proceso" className="py-24 sm:py-32 bg-[#faf3eb] border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-14 border-b border-stone-200 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Ruta Metodológica
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Proceso de Obra
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-600 uppercase tracking-widest tabular-nums">
            Fase {currentStep.number} de 06 · {currentStep.duration}
          </p>
        </div>

        {/* Horizontal Step Track */}
        <div
          role="tablist"
          aria-label="Fases del proceso constructivo"
          className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-14 border-b border-stone-200 pb-6"
        >
          {STEPS.map((step, idx) => (
            <button
              key={step.number}
              type="button"
              role="tab"
              id={`tab-fase-${step.number}`}
              aria-selected={activeStepIdx === idx}
              aria-controls={`panel-fase-${step.number}`}
              onClick={() => setActiveStepIdx(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`text-left p-3 rounded-lg transition-all duration-200 font-mono text-xs border ${
                activeStepIdx === idx
                  ? "bg-white border-red-600 text-neutral-900 shadow-xs font-semibold"
                  : "border-transparent text-neutral-600 hover:bg-white/70 hover:text-neutral-900"
              }`}
            >
              <span
                className={`block text-[11px] mb-0.5 tabular-nums ${
                  activeStepIdx === idx ? "text-red-700 font-semibold" : "text-neutral-500"
                }`}
              >
                {step.number}.
              </span>
              <span className="block font-medium truncate">{step.title}</span>
            </button>
          ))}
          <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[2px] bg-stone-200 overflow-hidden" aria-hidden="true">
            <div
              className="h-full bg-red-600 transition-all duration-300 ease-out"
              style={{ width: `${((activeStepIdx + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Editorial Detail Layout */}
        <div
          key={currentStep.number}
          role="tabpanel"
          id={`panel-fase-${currentStep.number}`}
          aria-labelledby={`tab-fase-${currentStep.number}`}
          className="arq-fade-up grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-baseline"
        >
          <div className="lg:col-span-5 space-y-4">
            <span
              className="text-5xl sm:text-6xl font-mono font-light text-stone-400 block tabular-nums"
              aria-hidden="true"
            >
              {currentStep.number}
            </span>
            <span className="text-xs font-mono text-red-700 uppercase tracking-widest block font-medium">
              {currentStep.subtitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-neutral-900 tracking-tight">
              {currentStep.title}
            </h3>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed pt-1">
              {currentStep.description}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-stone-200 lg:pl-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600 font-medium block mb-3">
                Entregables de la Fase
              </span>
              <ul className="space-y-2.5 text-sm text-neutral-700">
                {currentStep.deliverables.map((del, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono text-neutral-600 leading-relaxed">
                “{currentStep.highlights}”
              </span>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote?.({
                    message: `Quisiera cotizar la Fase ${currentStep.number}: ${currentStep.title} (${currentStep.subtitle}).`,
                  })
                }
                className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-700 transition-colors whitespace-nowrap shrink-0 border-b border-neutral-900 hover:border-red-700 pb-1 self-start sm:self-auto"
              >
                <span>Cotizar esta Fase</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-red-700 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
