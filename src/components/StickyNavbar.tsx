// StickyNavbar with always‑rendered sticky bar, accessibility, scroll‑spy and binational label
import * as React from "react"
import { Menu, X, ArrowRight } from "lucide-react"

// Sections used for navigation and scroll‑spy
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

  // Show sticky bar after scroll threshold and update active section (scroll‑spy)
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120)
      // Determine which section is closest to top of viewport
      const nearest = SECTIONS.reduce((best, sec) => {
        const el = document.getElementById(sec.id)
        if (!el) return best
        const top = Math.abs(el.getBoundingClientRect().top)
        return top < best.top ? { id: sec.id, top } : best
      }, { id: SECTIONS[0].id, top: Infinity })
      setActive(nearest.id)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on Escape key or when scrolling
  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) setMobileMenuOpen(false)
    }
    const handleScrollClose = () => mobileMenuOpen && setMobileMenuOpen(false)
    window.addEventListener("keydown", handleEsc)
    window.addEventListener("scroll", handleScrollClose)
    return () => {
      window.removeEventListener("keydown", handleEsc)
      window.removeEventListener("scroll", handleScrollClose)
    }
  }, [mobileMenuOpen])

  const navLinks = SECTIONS.map(sec => (
    <a
      key={sec.id}
      href={`#${sec.id}`}
      className={`hover:text-neutral-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${active === sec.id ? "text-neutral-950 dark:text-white font-semibold" : "text-neutral-500 dark:text-neutral-400"}`}
    >
      {sec.label}
    </a>
  ))

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-opacity duration-300 ${scrolled ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      aria-label="Navegación principal de Arquicons"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div className="flex items-center justify-between px-6 py-2.5 rounded-full bg-white/80 dark:bg-[#0c0a09]/85 backdrop-blur-md border border-neutral-200/60 dark:border-neutral-800/60 shadow-lg transition-all">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2" aria-label="Inicio">
            <div className="w-6 h-6 rounded bg-neutral-950 dark:bg-white flex items-center justify-center text-white dark:text-black font-mono font-bold text-xs">
              A
            </div>
            <span className="font-mono font-medium tracking-wider text-xs text-neutral-900 dark:text-white">
              ARQUICONS
            </span>
          </a>

          {/* Binational label */}
          <span className="hidden sm:inline font-mono text-xs text-neutral-500 uppercase tracking-widest">
            COL 🇨🇴 • CRI 🇨🇷
          </span>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-mono" role="navigation" aria-label="Secciones principales">
            {navLinks}
          </nav>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#cotizar"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 text-xs font-mono uppercase tracking-wider transition-colors hover:bg-neutral-800 hover:translate-x-1 hover:scale-105"
            >
              <span>Cotizar Obra</span>
              <ArrowRight className="w-3 h-3 text-red-500" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-neutral-600 dark:text-neutral-300"
            aria-label="Menú"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav"
            className="lg:hidden mt-2 p-5 rounded-2xl bg-white/95 dark:bg-[#0c0a09]/95 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 shadow-xl font-mono text-xs animate-in slide-in-from-top-2"
          >
            <nav className="flex flex-col gap-3" role="navigation" aria-label="Menú móvil">
              {navLinks}
              <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800">
                <a
                  href="#cotizar"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold"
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
