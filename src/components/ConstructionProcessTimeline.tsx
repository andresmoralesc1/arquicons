import * as React from "react"
import { ArrowRight } from "lucide-react"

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
    title: "Topografía & Geotecnia",
    subtitle: "Estudio de Suelos",
    duration: "2 a 3 semanas",
    deliverables: [
      "Levantamiento topográfico digital láser",
      "Estudio de suelos y capacidad portante",
      "Revisión normativa de POT",
      "Disponibilidad de servicios públicos",
    ],
    description: "Analizamos las características físicas y geotécnicas del terreno para determinar la cimentación óptima y asegurar la estabilidad de la estructura.",
    highlights: "Evita asentamientos futuros y sobrecostos en excavaciones.",
  },
  {
    number: "02",
    title: "Modelado BIM 3D & Estructura",
    subtitle: "Diseño & Ingeniería",
    duration: "4 a 6 semanas",
    deliverables: [
      "Renders fotorrealistas en 3D de alta definición",
      "Planos arquitectónicos de plantas, cortes y fachadas",
      "Cálculo estructural bajo NSR-10 / Código Sísmico CR",
      "Diseño de redes hidrosanitarias y eléctricas",
    ],
    description: "Proyectamos el edificio de manera virtual en 3D para evaluar la iluminación, confort térmico, funcionalidad y cuantificar el 100% de los materiales.",
    highlights: "Aprobación visual total del cliente antes de iniciar obra.",
  },
  {
    number: "03",
    title: "Licenciamiento & Permisos",
    subtitle: "Curaduría / Municipalidad",
    duration: "4 a 8 semanas",
    deliverables: [
      "Radicación legal ante Curaduría Urbana o Municipal",
      "Memorias de cálculo y estudio geotécnico firmado",
      "Plan de Manejo Ambiental y de Tráfico (PMT)",
      "Obtención y ejecutoria de Licencia de Construcción",
    ],
    description: "Nuestro equipo jurídico y de arquitectura gestiona los trámites normativos para que la inversión cumpla al 100% las exigencias de ley.",
    highlights: "Tranquilidad jurídica y blindaje contra multas o suspensiones.",
  },
  {
    number: "04",
    title: "Cimentación & Estructura",
    subtitle: "Lean Construction",
    duration: "Según escala de obra",
    deliverables: [
      "Excavación y cimentación profunda / zapatas / pilotes",
      "Estructura de concreto reforzado o perfiles metálicos",
      "Fundición de losas de entrepiso y cubierta",
      "Ensayos de resistencia a compresión en laboratorio",
    ],
    description: "Construcción por fases sincronizadas bajo estándares de seguridad industrial, reduciendo mermas de material y optimizando los tiempos de fraguado.",
    highlights: "Supervisión diaria por ingenieros residentes e interventores.",
  },
  {
    number: "05",
    title: "Redes & Acabados de Autor",
    subtitle: "Instalaciones & Detalle",
    duration: "6 a 12 semanas",
    deliverables: [
      "Instalaciones eléctricas y cableado estructurado",
      "Redes hidrosanitarias, presión hidroneumática y gas",
      "Instalación de pisos en porcelanato/mármol",
      "Carpintería en madera, aluminio y vidrio templado",
    ],
    description: "Instalación rigurosa de cada elemento estético y funcional garantizando acabados impecables, juntas perfectas y confort acústico.",
    highlights: "Materiales certificados de primera calidad probada.",
  },
  {
    number: "06",
    title: "Pruebas & Entrega de Llaves",
    subtitle: "Garantía Postventa",
    duration: "1 a 2 semanas",
    deliverables: [
      "Pruebas de estanqueidad, presión y puesta en marcha",
      "Manual de uso y planos as-built definitivos",
      "Acta formal de recibo a satisfacción",
      "Póliza de estabilidad de obra y garantía postventa",
    ],
    description: "Revisión exhaustiva punto por punto junto al cliente antes de la entrega final de llaves, con respaldo postventa y soporte continuo.",
    highlights: "Compromiso de durabilidad y acompañamiento garantizado.",
  },
]

export default function ConstructionProcessTimeline() {
  const [activeStepIdx, setActiveStepIdx] = React.useState(1)
  const currentStep = STEPS[activeStepIdx]

  return (
    <section id="proceso" className="py-28 sm:py-36 bg-[#faf3eb] border-t border-stone-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-16 border-b border-stone-200/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 font-medium">
              Ruta Metodológica
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Proceso de Obra
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
            Fase {currentStep.number} de 06 • {currentStep.duration}
          </p>
        </div>

        {/* Minimalist Horizontal Step Track */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-16 border-b border-stone-200/80 pb-6">
          {STEPS.map((step, idx) => (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStepIdx(idx)}
              className={`text-left p-3 rounded-lg transition-all duration-200 font-mono text-xs border active:scale-[0.98] ${
                activeStepIdx === idx
                  ? "bg-white border-red-600/80 text-neutral-900 shadow-xs font-medium"
                  : "border-transparent text-neutral-500 hover:bg-white/60 hover:text-neutral-900"
              }`}
            >
              <span className={`block text-[11px] mb-0.5 transition-colors ${activeStepIdx === idx ? "text-red-600 font-semibold" : "opacity-60"}`}>0{idx + 1}.</span>
              <span className="block font-medium truncate">{step.title}</span>
            </button>
          ))}
          <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[2px] bg-stone-200/70 overflow-hidden">
            <div
              className="h-full bg-red-600 transition-all duration-300 ease-out"
              style={{ width: `${((activeStepIdx + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Minimalist Editorial Detail Layout */}
        <div key={currentStep.number} className="arq-fade-up grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-baseline">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-5xl sm:text-6xl font-mono font-light text-stone-300 block">
              {currentStep.number}
            </span>
            <span className="text-xs font-mono text-red-600 uppercase tracking-widest block">
              {currentStep.subtitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-neutral-900 tracking-tight">
              {currentStep.title}
            </h3>
            <p className="text-sm text-neutral-600 font-light leading-relaxed pt-2">
              {currentStep.description}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-stone-200/80 lg:pl-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block mb-3">
                Entregables de la Fase
              </span>
              <ul className="space-y-2.5 font-mono text-xs text-neutral-700">
                {currentStep.deliverables.map((del, i) => (
                  <li key={i} className="group flex items-center gap-2.5 transition-transform duration-200 hover:translate-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 transition-transform duration-200 group-hover:scale-125" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-500">
                "{currentStep.highlights}"
              </span>
              <a
                href="#cotizar"
                className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-600 transition-colors"
              >
                <span>Cotizar esta Fase</span>
                <ArrowRight className="w-3 h-3 text-red-600 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
