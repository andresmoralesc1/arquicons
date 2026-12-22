import * as React from "react"
import { BRAND_LOGOS, PROJECTS, type Project } from "@/data/arquiconsData"
import { MapPin, X, ArrowUpRight, ArrowRight, Building2 } from "lucide-react"
import type { QuotePrefill } from "@/components/QuoteSection"

interface ProjectsSectionProps {
  onRequestQuote?: (prefill: QuotePrefill) => void
}

export default function ProjectsSection({ onRequestQuote }: ProjectsSectionProps) {
  const [filter, setFilter] = React.useState<string>("Todos")
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({})

  const categories = ["Todos", "Residencial", "Comercial", "Industrial", "EDS"]

  const filteredProjects =
    filter === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  React.useEffect(() => {
    if (!selectedProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="proyectos" className="py-24 sm:py-32 bg-white border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-14 border-b border-stone-200 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Obras y Portafolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Proyectos Seleccionados
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar obras por categoría"
            className="flex flex-wrap gap-4 sm:gap-6 font-mono text-xs"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`transition-colors py-1.5 border-b-2 whitespace-nowrap ${
                  filter === cat
                    ? "border-red-600 text-neutral-900 font-semibold"
                    : "border-transparent text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* EDS Division Identity Showcase */}
        <div className="mb-12 rounded-2xl border border-stone-200 bg-[#faf3eb] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
          <div className="shrink-0 rounded-xl border border-stone-200 bg-white px-6 py-5 shadow-xs flex items-center justify-center lg:w-[340px]">
            <img
              src={BRAND_LOGOS.eds}
              alt="Logo Construcciones Arquicons — División Estaciones de Servicio"
              className="h-24 sm:h-28 w-auto object-contain"
            />
          </div>

          <div className="flex-1 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium block">
              División Especializada · Infraestructura Energética
            </span>
            <h3 className="text-xl sm:text-2xl font-light tracking-tight text-neutral-900">
              Estaciones de Servicio (EDS)
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed max-w-2xl">
              Identidad oficial para nuestros proyectos de ingeniería, marquesinas estructurales,
              tanques subterráneos, islas de despacho y zonas de conveniencia en Colombia y Costa Rica.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setFilter(filter === "EDS" ? "Todos" : "EDS")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
              >
                <span>{filter === "EDS" ? "Ver todas las obras" : "Filtrar obras EDS"}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onRequestQuote?.({
                    sector: "EDS",
                    message: "Solicito cotización para un proyecto de Estación de Servicio (EDS).",
                  })
                }
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
              >
                <span>Cotizar EDS</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProjects.map((project, idx) => {
            const isBroken = Boolean(failedImages[project.id])
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group text-left cursor-pointer space-y-4 transition-transform duration-300 hover:-translate-y-1 rounded-xl"
                aria-label={`Ver detalle del proyecto ${project.title} en ${project.city}`}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#faf3eb] border border-stone-200 shadow-xs group-hover:shadow-md transition-shadow duration-300">
                  {isBroken ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center text-neutral-600">
                      <Building2 className="w-7 h-7 text-red-700" aria-hidden="true" />
                      <span className="font-mono text-xs text-neutral-800">{project.title}</span>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.city}, ${project.country}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  )}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-2.5 py-1 rounded bg-white/95 text-neutral-900 text-[11px] font-mono border border-stone-200 transition-colors duration-200 group-hover:border-red-600/60 tabular-nums">
                      0{idx + 1} · {project.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-600">
                    <span>
                      {project.city}, {project.country}
                    </span>
                    <span className="tabular-nums">{project.area}</span>
                  </div>
                  <h3 className="text-lg font-medium text-neutral-900 group-hover:text-red-700 transition-colors flex items-center justify-between gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200"
                      aria-hidden="true"
                    />
                  </h3>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Accessible Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm"
        >
          <div
            className="arq-pop relative w-full max-w-2xl bg-white text-neutral-900 rounded-xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Cerrar detalle del proyecto"
              className="absolute top-4 right-4 min-w-10 min-h-10 flex items-center justify-center rounded-lg hover:bg-[#faf3eb] text-neutral-700 hover:text-neutral-950 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#faf3eb] border border-stone-200">
              {failedImages[selectedProject.id] ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center text-neutral-600">
                  <Building2 className="w-8 h-8 text-red-700" aria-hidden="true" />
                  <span className="font-mono text-xs text-neutral-800">{selectedProject.title}</span>
                </div>
              ) : (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-red-700 mb-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {selectedProject.location}, {selectedProject.city} ({selectedProject.country})
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-light tracking-tight text-neutral-900"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-stone-200 py-3.5 text-xs font-mono">
                <div>
                  <span className="block text-neutral-600">ÁREA</span>
                  <span className="font-semibold text-neutral-900 tabular-nums">
                    {selectedProject.area}
                  </span>
                </div>
                <div>
                  <span className="block text-neutral-600">AÑO</span>
                  <span className="font-semibold text-neutral-900 tabular-nums">
                    {selectedProject.year}
                  </span>
                </div>
                <div>
                  <span className="block text-neutral-600">TIPOLOGÍA</span>
                  <span className="font-semibold text-neutral-900">{selectedProject.category}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="font-mono text-xs text-neutral-600">
                  {selectedProject.tags.join(" · ")}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const proj = selectedProject
                    setSelectedProject(null)
                    onRequestQuote?.({
                      sector: proj.category,
                      message: `Me interesa cotizar un proyecto similar a ${proj.title} (${proj.area}).`,
                    })
                  }}
                  className="group inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Cotizar obra similar</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
