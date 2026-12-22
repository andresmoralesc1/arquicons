import SketchCityHero from "@/components/ui/sketch-city-hero"
import { ArrowRight } from "lucide-react"
import { BRAND_LOGOS } from "@/data/arquiconsData"

interface ArchitecturalHeroProps {
  onSelectSector?: (sectorId: string) => void
}

export default function ArchitecturalHero({ onSelectSector }: ArchitecturalHeroProps) {
  return (
    <div className="relative w-full bg-[#faf3eb] print:hidden">
      {/* Main Sketch City Hero adapted for Architecture */}
      <div className="relative">
        <SketchCityHero
          brand="ARQUICONS"
          logoSrc={BRAND_LOGOS.corporate}
          logoAlt="Construcciones Arquicons — Arquitectos e Ingenieros S.A.S."
          menuLabel="Sectores"
          menuItems={[
            { label: "Residencial", href: "#sectores", onSelect: () => onSelectSector?.("residencial") },
            { label: "Comercial y Oficinas", href: "#sectores", onSelect: () => onSelectSector?.("comercial") },
            { label: "Industrial", href: "#sectores", onSelect: () => onSelectSector?.("industrial") },
            { label: "Hoteles y Hospitalidad", href: "#sectores", onSelect: () => onSelectSector?.("hoteles") },
            { label: "Estaciones de Servicio (EDS)", href: "#sectores", onSelect: () => onSelectSector?.("eds") },
            { label: "Comparador 3D BIM", href: "#comparador-3d" },
            { label: "Calculadora de Costos", href: "#calculadora" },
          ]}
          linkLabel="Ver Obras"
          linkHref="#proyectos"
          headline={["Arquitectura de Autor.", "Construcción en 3D."]}
          stats={[
            { value: 18, label: "Años de trayectoria" },
            { value: 120, label: "Obras ejecutadas" },
            { value: 85000, label: "m² construidos" },
          ]}
          blurb="Firma binacional en Colombia y Costa Rica. Modelado BIM de alta fidelidad, cálculo sismorresistente, licencias y ejecución ajustada de obras."
          accent="#dc2626"
          height="88vh"
          imageBase="/hero/"
          fontHref={null}
        />

        {/* Architectural Capabilities Ribbon */}
        <div className="max-w-6xl mx-auto px-4 -mt-8 sm:-mt-10 relative z-20">
          <div className="bg-white/95 backdrop-blur-md px-6 sm:px-8 py-5 rounded-xl border border-stone-200 shadow-lg shadow-stone-900/5 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-700 font-semibold uppercase tracking-wider block">
                01. BIM 3D
              </span>
              <h2 className="font-semibold text-neutral-900 text-sm">
                Modelado Fotorrealista
              </h2>
              <p className="text-xs text-neutral-600">Cálculo exacto de materiales previo a obra.</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-700 font-semibold uppercase tracking-wider block">
                02. Seguridad
              </span>
              <h2 className="font-semibold text-neutral-900 text-sm">
                Control de Riesgos
              </h2>
              <p className="text-xs text-neutral-600">Mitigación estricta y supervisión técnica.</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-700 font-semibold uppercase tracking-wider block">
                03. Legalidad
              </span>
              <h2 className="font-semibold text-neutral-900 text-sm">
                Licencias y Curaduría
              </h2>
              <p className="text-xs text-neutral-600">Gestión urbanística en Bogotá y San José.</p>
            </div>

            <div className="pt-2 md:pt-0">
              <a
                href="#cotizar"
                className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-medium tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>Cotizar Proyecto</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
