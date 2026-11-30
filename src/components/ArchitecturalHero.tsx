import SketchCityHero from "@/components/ui/sketch-city-hero"
import { ArrowRight } from "lucide-react"

export default function ArchitecturalHero() {
  return (
    <div className="relative w-full bg-[#faf3eb] dark:bg-[#0c0a09]">
      {/* Top architectural notice - ultra minimal */}
      <div className="bg-[#1c1917] text-neutral-400 text-xs py-2 px-6 border-b border-neutral-800/80">
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <span className="font-mono text-neutral-200 tracking-wider text-[11px] font-medium">
              ARQUICONS S.A.S.
            </span>
            <span className="text-neutral-700">/</span>
            <span className="text-neutral-400 hidden sm:inline text-xs">
              Estudio de Arquitectura e Ingeniería Civil
            </span>
            <span className="text-neutral-500 text-[11px] hidden md:inline">
              [ Bogotá • San José ]
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono">
            <a
              href="#sedes"
              className="text-neutral-400 hover:text-white transition-colors"
            >
              Sedes 🇨🇴 🇨🇷
            </a>
            <a
              href="https://wa.me/573170784736?text=Hola%20Arquicons,%20quisiera%20asesoría%20para%20un%20proyecto."
              target="_blank"
              rel="noreferrer"
              className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1 font-medium"
            >
              <span>Contacto Directo</span>
              <ArrowRight className="w-3 h-3 text-red-500" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sketch City Hero adapted for Architecture */}
      <div className="relative">
        <SketchCityHero
          brand="ARQUICONS"
          menuLabel="Sectores"
          menuItems={["Residencial", "Comercial", "Industrial", "Hoteles"]}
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
        />

        {/* Minimalist Architectural Ribbon (No bulky colorful cards) */}
        <div className="max-w-6xl mx-auto px-4 -mt-8 sm:-mt-10 relative z-20">
          <div className="bg-white/95 dark:bg-[#171717]/95 backdrop-blur-md px-6 sm:px-8 py-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 shadow-xl shadow-black/5 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-600 dark:text-red-500 font-semibold uppercase tracking-wider">
                01 / BIM 3D
              </span>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                Modelado Fotorrealista
              </h4>
              <p className="text-xs text-neutral-500">Cálculo exacto de materiales previo a obra.</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-600 dark:text-red-500 font-semibold uppercase tracking-wider">
                02 / Seguridad
              </span>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                Control de Riesgos
              </h4>
              <p className="text-xs text-neutral-500">Mitigación estricta y supervisión técnica.</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[11px] font-mono text-red-600 dark:text-red-500 font-semibold uppercase tracking-wider">
                03 / Legalidad
              </span>
              <h4 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                Licencias & Curaduría
              </h4>
              <p className="text-xs text-neutral-500">Gestión urbanística e interventorías.</p>
            </div>

            <div className="pt-2 md:pt-0">
              <a
                href="#cotizar"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-white text-xs font-mono font-medium tracking-wider uppercase transition-all shadow-sm"
              >
                <span>Cotizar Proyecto</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
