import * as React from "react"
import { PROJECTS, type Project } from "@/data/arquiconsData"
import { MapPin, X, ArrowUpRight } from "lucide-react"

export default function ProjectsSection() {
  const [filter, setFilter] = React.useState<string>("Todos")
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)

  const categories = ["Todos", "Residencial", "Industrial", "EDS"]

  const filteredProjects =
    filter === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="proyectos" className="py-28 sm:py-36 bg-white border-t border-stone-200/70">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-6 mb-16 border-b border-stone-200/80 pb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 font-medium">
              Obras & Portafolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Proyectos Seleccionados
            </h2>
          </div>

          {/* Minimalist Filter Tabs */}
          <div className="flex flex-wrap gap-4 sm:gap-6 font-mono text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`transition-colors pb-1 border-b-2 ${
                  filter === cat
                    ? "border-red-600 text-neutral-900 font-semibold"
                    : "border-transparent text-neutral-400 hover:text-neutral-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Minimalist Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer space-y-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-xl bg-[#faf3eb] border border-stone-200/70 shadow-xs group-hover:shadow-md transition-shadow duration-300">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 rounded bg-white/90 backdrop-blur-sm text-neutral-900 text-[11px] font-mono border border-stone-200/80 transition-colors duration-200 group-hover:border-red-600/50">
                    0{idx + 1} / {project.category}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                  <span>{project.city}, {project.country}</span>
                  <span>{project.area}</span>
                </div>
                <h3 className="text-lg font-medium text-neutral-900 group-hover:text-red-600 transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200" />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Minimalist Detail Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md"
        >
          <div
            className="arq-pop relative w-full max-w-2xl bg-white text-neutral-900 rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#faf3eb] text-neutral-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#faf3eb]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-red-600 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedProject.location}, {selectedProject.city} ({selectedProject.country})</span>
                </div>
                <h3 className="text-2xl font-light tracking-tight text-neutral-900">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm text-neutral-600 font-light leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-stone-200 py-3 text-xs font-mono">
                <div>
                  <span className="block text-neutral-400">ÁREA</span>
                  <span className="font-medium text-neutral-900">{selectedProject.area}</span>
                </div>
                <div>
                  <span className="block text-neutral-400">AÑO</span>
                  <span className="font-medium text-neutral-900">{selectedProject.year}</span>
                </div>
                <div>
                  <span className="block text-neutral-400">TIPOLOGÍA</span>
                  <span className="font-medium text-neutral-900">{selectedProject.category}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-neutral-600">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-[#faf3eb] border border-stone-200/70">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
