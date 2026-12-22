import * as React from "react"
import { Menu, X, ArrowRight } from "lucide-react"
import { BRAND_LOGOS } from "@/data/arquiconsData"

const SECTIONS = [
  { id: "pilares", label: "Pilares" },
  { id: "comparador-3d", label: "BIM 3D" },
  { id: "sectores", label: "Sectores" },
  { id: "proceso", label: "Proceso" },
  { id: "proyectos", label: "Obras" },
  { id: "calculadora", label: "Calculadora" },
  { id: "sedes", label: "Sedes" },
]

export default function StickyNavbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [active, setActive] = React.useState<string>(SECTIONS[0].id)

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 140)
      const nearest = SECTIONS.reduce(
        (best, sec) => {
          const el = document.getElementById(sec.id)
          if (!el) return best
          const top = Math.abs(el.getBoundingClientRect().top - 96)
          return top < best.top ? { id: sec.id, top } : best
        },
        { id: SECTIONS[0].id, top: Infinity },
      )
      setActive(nearest.id)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    if (!mobileMenuOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
    }
    const handleScrollClose = () => setMobileMenuOpen(false)
    window.addEventListener("keydown", handleEsc)
    window.addEventListener("scroll", handleScrollClose, { passive: true })
    return () => {
      window.removeEventListener("keydown", handleEsc)
      window.removeEventListener("scroll", handleScrollClose)
    }
  }, [mobileMenuOpen])

  const navLinks = SECTIONS.map((sec) => (
    <a
      key={sec.id}
      href={`#${sec.id}`}
      onClick={() => setMobileMenuOpen(false)}
      aria-current={active === sec.id ? "location" : undefined}
      className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
        active === sec.id
          ? "text-neutral-950 font-semibold border-red-600"
          : "text-neutral-600 hover:text-neutral-950 border-transparent"
      }`}
    >
      {sec.label}
    </a>
  ))

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 print:hidden transition-all duration-300 ${
        scrolled
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
      aria-label="Navegación principal de Arquicons"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div className="flex items-center justify-between gap-8 px-5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-lg shadow-stone-900/5">
          {/* Zone 1: Brand */}
          <a
            href="#top"
            className="flex items-center shrink-0 hover:opacity-85 transition-opacity"
            aria-label="ARQUICONS, volver al inicio"
          >
            <img
              src={BRAND_LOGOS.corporate}
              alt="Construcciones Arquicons — Arquitectos e Ingenieros S.A.S."
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Desktop navigation */}
          <nav
            className="hidden lg:flex items-center gap-6 text-xs font-mono"
            aria-label="Secciones principales"
          >
            {navLinks}
          </nav>

          {/* Zone 3: Single primary action + Mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#cotizar"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Cotizar Obra</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden min-w-10 min-h-10 flex items-center justify-center rounded-lg text-neutral-800 hover:bg-[#faf3eb] transition-colors"
              aria-label={mobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav"
            className="lg:hidden mt-2 p-5 rounded-xl bg-white/98 backdrop-blur-md border border-stone-200 shadow-xl font-mono text-xs"
          >
            <nav className="flex flex-col gap-3" aria-label="Menú móvil">
              {navLinks}
              <div className="pt-3 border-t border-stone-200">
                <a
                  href="#cotizar"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold uppercase tracking-wider"
                >
                  Cotizar Proyecto
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
