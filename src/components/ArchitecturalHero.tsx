import SketchCityHero from "@/components/ui/sketch-city-hero"
import { ArrowRight } from "lucide-react"

export default function ArchitecturalHero() {
  return (
    <div className="relative w-full bg-[#faf3eb]">
      {/* Top architectural notice - ultra minimal */}
      <div className="bg-white text-neutral-600 text-xs py-2 px-6 border-b border-stone-200/80">
        <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <span className="font-mono text-neutral-900 tracking-wider text-[11px] font-medium">
              ARQUICONS S.A.S.
            </span>
            <span className="text-stone-300">/</span>
            <span className="text-neutral-600 hidden sm:inline text-xs">
              Estudio de Arquitectura e Ingeniería Civil
            </span>
            <span className="text-neutral-400 text-[11px] hidden md:inline">
              [ Bogotá • San José ]
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono">
            <a
              href="#sedes"
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Sedes 🇨🇴 🇨🇷
            </a>
            <a
              href="https://wa.me/573170784736?text=Hola%20Arquicons,%20quisiera%20asesoría%20para%20un%20proyecto."
              target="_blank"
              rel="noreferrer"
              className="text-neutral-900 hover:text-red-600 transition-colors flex items-center gap-1 font-medium"
            >
              <span>Contacto Directo</span>
              <ArrowRight className="w-3 h-3 text-red-600" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sketch City Hero adapted for Architecture */}
      <div className="relative">
        <SketchCityHero
          brand="ARQUICONS"
          menuLabel="Sectores"
          menuItems={[
            { label: "Residencial", href: "#sectores" },
            { label: "Comercial & Oficinas", href: "#sectores" },
            { label: "Industrial", href: "#sectores" },
            { label: "Hoteles & Estaciones EDS", href: "#proyectos" },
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
        />

        {/* Minimalist Architectural Ribbon (No bulky colorful cards) */}
        <div className="max-w-6xl mx-auto px-4 -mt-8 sm:-mt-10 relative z-20">
          <div className="bg-white/95 backdrop-blur-md px-6 sm:px-8 py-5 rounded-2xl border border-stone-200/80 shadow-xl shadow-stone-900/5 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="group space-y-0.5 transition-transform duration-200 hover:-translate-y-0.5">
              <span className="text-[11px] font-mono text-red-600 font-semibold uppercase tracking-wider inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                01 / BIM 3D
              </span>
              <h4 className="font-medium text-neutral-900 text-sm">
                Modelado Fotorrealista
              </h4>
              <p className="text-xs text-neutral-500">Cálculo exacto de materiales previo a obra.</p>
            </div>

            <div className="group space-y-0.5 transition-transform duration-200 hover:-translate-y-0.5">
              <span className="text-[11px] font-mono text-red-600 font-semibold uppercase tracking-wider inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                02 / Seguridad
              </span>
              <h4 className="font-medium text-neutral-900 text-sm">
                Control de Riesgos
              </h4>
              <p className="text-xs text-neutral-500">Mitigación estricta y supervisión técnica.</p>
            </div>

            <div className="group space-y-0.5 transition-transform duration-200 hover:-translate-y-0.5">
              <span className="text-[11px] font-mono text-red-600 font-semibold uppercase tracking-wider inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                03 / Legalidad
              </span>
              <h4 className="font-medium text-neutral-900 text-sm">
                Licencias & Curaduría
              </h4>
              <p className="text-xs text-neutral-500">Gestión urbanística e interventorías.</p>
            </div>

            <div className="pt-2 md:pt-0">
              <a
                href="#cotizar"
                className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-medium tracking-wider uppercase transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                <span>Cotizar Proyecto</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
