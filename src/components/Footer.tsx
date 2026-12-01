import * as React from "react"
import { Phone, Mail, MapPin, ArrowUp, Copy, Check, Compass } from "lucide-react"

function FooterCopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copiar ${label}`}
      aria-label={`Copiar ${label} al portapapeles`}
      className="p-1 rounded text-neutral-400 hover:text-neutral-900 hover:bg-[#faf3eb] border border-transparent hover:border-stone-200 transition-colors active:scale-95 ml-auto flex-shrink-0"
    >
      {copied ? (
        <Check className="w-3 h-3 text-emerald-600 animate-in zoom-in-50" />
      ) : (
        <Copy className="w-3 h-3 opacity-60 hover:opacity-100" />
      )}
    </button>
  )
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer aria-label="Pie de página de Arquicons" className="bg-white text-neutral-600 text-sm border-t border-stone-200">
      {/* Pre-footer Architectural Studio Ribbon */}
      <div className="border-b border-stone-200 bg-[#faf3eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Compass className="w-4 h-4 text-red-600 animate-spin-slow" />
            <span className="font-mono text-xs tracking-widest uppercase text-neutral-800">
              ESTUDIO BINACIONAL DE ARQUITECTURA E INGENIERÍA
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-[11px] text-neutral-600">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
              <span>COL: NSR-10</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
              <span>CRI: CSCR 2010/2014</span>
            </span>
            <span className="text-stone-300 hidden sm:inline">|</span>
            <span className="text-neutral-600">ISO 9001 / SG-SST</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Studio coordinates (col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#faf3eb] border border-stone-200 flex items-center justify-center text-neutral-900 font-mono font-bold text-sm tracking-wider">
                A
              </div>
              <span className="text-lg font-bold tracking-tight text-neutral-900 font-mono">
                ARQUICONS
              </span>
              <span className="text-[10px] px-1.5 py-0.5 bg-[#faf3eb] border border-stone-200 text-neutral-600 font-mono tracking-widest">
                S.A.S.
              </span>
            </div>

            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-sm font-light">
              Firma interdisciplinaria de arquitectos e ingenieros constructores. Especialistas en diseño BIM 3D, consultoría estructural, legalización urbanística y gerencia integral de obra en Colombia y Costa Rica.
            </p>

            <div className="pt-2 text-[11px] text-neutral-500 font-mono space-y-1.5 border-t border-stone-200">
              <p className="flex items-center justify-between">
                <span>SEDE BOGOTÁ:</span>
                <span className="text-neutral-700">4°43′N 74°04′W</span>
              </p>
              <p className="flex items-center justify-between">
                <span>SEDE SAN JOSÉ:</span>
                <span className="text-neutral-700">9°56′N 84°08′W</span>
              </p>
              <p className="text-[10px] text-neutral-500 pt-1">
                NIT: ARQUICONS S.A.S. • Registro Mercantil Cámara de Comercio de Bogotá
              </p>
            </div>
          </div>

          {/* Sectores (col 5-6) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-neutral-900 text-[10px] font-semibold uppercase tracking-widest font-mono mb-4">
              Sectores
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <a href="#sectores" className="hover:text-red-600 transition-colors block">
                  01. Residencial
                </a>
              </li>
              <li>
                <a href="#sectores" className="hover:text-red-600 transition-colors block">
                  02. Comercial
                </a>
              </li>
              <li>
                <a href="#sectores" className="hover:text-red-600 transition-colors block">
                  03. Industrial
                </a>
              </li>
              <li>
                <a href="#sectores" className="hover:text-red-600 transition-colors block">
                  04. Hotelero
                </a>
              </li>
              <li>
                <a href="#sectores" className="hover:text-red-600 transition-colors block">
                  05. Estaciones EDS
                </a>
              </li>
            </ul>
          </div>

          {/* Metodología & Normativa (col 7-9) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-neutral-900 text-[10px] font-semibold uppercase tracking-widest font-mono mb-4">
              Metodología & Obra
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <a href="#pilares" className="hover:text-red-600 transition-colors block">
                  Modelado BIM 3D (LOD 350+)
                </a>
              </li>
              <li>
                <a href="#pilares" className="hover:text-red-600 transition-colors block">
                  Seguridad en Obra (SG-SST)
                </a>
              </li>
              <li>
                <a href="#pilares" className="hover:text-red-600 transition-colors block">
                  Lean Construction & Control Costos
                </a>
              </li>
              <li>
                <a href="#pilares" className="hover:text-red-600 transition-colors block">
                  Licencias de Construcción & Curaduría
                </a>
              </li>
              <li>
                <a href="#proyectos" className="hover:text-red-600 transition-colors block">
                  Portafolio de Obras Realizadas
                </a>
              </li>
            </ul>
          </div>

          {/* Contacts (col 10-12) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-neutral-900 text-[10px] font-semibold uppercase tracking-widest font-mono mb-4">
              Atención Directa
            </h4>
            <ul className="space-y-3 text-xs font-light">
              <li className="flex items-start gap-2 group">
                <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="flex-1 text-neutral-700">
                  Calle 130 N° 58 – 20, Of. 301-303, Bogotá D.C.
                </span>
                <FooterCopyButton text="Calle 130 N° 58 – 20, Of. 301 - 303, Bogotá D.C." label="dirección Bogotá" />
              </li>

              <li className="flex items-start gap-2 group">
                <MapPin className="w-3.5 h-3.5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="flex-1 text-neutral-700">
                  Plaza Roble Edif. 5, Escazú, San José, CR
                </span>
                <FooterCopyButton text="Plaza Roble Edif. 5, San Rafael de Escazú, San José, Costa Rica" label="dirección Costa Rica" />
              </li>

              <li className="flex items-center gap-2 group">
                <Phone className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                <a
                  href="tel:+573170784736"
                  className="hover:text-red-600 transition-colors flex-1 text-neutral-700"
                  aria-label="Llamar al +57 317 078 4736"
                >
                  +57 317 078 4736
                </a>
                <FooterCopyButton text="+57 317 078 4736" label="teléfono móvil" />
              </li>

              <li className="flex items-center gap-2 group">
                <Phone className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
                <a
                  href="tel:+576015499263"
                  className="hover:text-red-600 transition-colors flex-1 text-neutral-700"
                  aria-label="Llamar al teléfono fijo (601) 549 9263"
                >
                  (601) 549 9263 (Fijo Bogotá)
                </a>
                <FooterCopyButton text="+57 601 549 9263" label="teléfono fijo" />
              </li>

              <li className="flex items-center gap-2 group">
                <Mail className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
                <a
                  href="mailto:contacto@arquicons.co"
                  className="hover:text-red-600 transition-colors flex-1 text-neutral-700"
                  aria-label="Enviar correo a contacto@arquicons.co"
                >
                  contacto@arquicons.co
                </a>
                <FooterCopyButton text="contacto@arquicons.co" label="correo" />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="font-light">
            © {new Date().getFullYear()} ARQUICONS S.A.S. Todos los derechos reservados. Arquitectura & Ingeniería Constructora.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-neutral-400 font-mono hidden md:inline">
              BOGOTÁ • SAN JOSÉ
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#faf3eb] hover:bg-white border border-stone-200 text-neutral-800 font-mono text-[11px] tracking-wider uppercase transition-colors active:scale-95"
              aria-label="Volver al inicio de la página"
            >
              <ArrowUp className="w-3 h-3" />
              <span>Inicio</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
