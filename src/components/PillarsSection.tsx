import { PILLARS } from "@/data/arquiconsData"

export default function PillarsSection() {
  return (
    <section id="pilares" className="py-24 sm:py-32 bg-white border-t border-stone-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-baseline mb-16 sm:mb-20">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium">
              Metodología y Rigor
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 mt-2">
              Pilares de Ejecución
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-neutral-600 font-normal leading-relaxed max-w-2xl">
              Brindamos servicios integrados de arquitectura, ingeniería y construcción ajustada. Diseñamos con precisión computarizada para garantizar obras seguras y duraderas en Colombia y Costa Rica.
            </p>
          </div>
        </div>

        {/* Minimalist Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pt-8 border-t border-stone-200">
          {PILLARS.map((pillar, idx) => (
            <article key={pillar.id} className="group space-y-4">
              <div className="relative flex items-baseline justify-between border-b border-stone-200 pb-3">
                <span className="text-2xl font-mono font-normal text-neutral-600 group-hover:text-red-700 transition-colors tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-600">
                  {pillar.subtitle.split(" ")[0]}
                </span>
                <span
                  className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-base font-semibold text-neutral-900 tracking-tight group-hover:text-red-700 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
