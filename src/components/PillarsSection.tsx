import { PILLARS } from "@/data/arquiconsData"

export default function PillarsSection() {
  return (
    <section id="pilares" className="py-28 sm:py-36 bg-[#faf9f6] dark:bg-[#0c0a09] border-t border-neutral-200/60 dark:border-neutral-800/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-baseline mb-20">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 dark:text-red-500 font-medium">
              Metodología & Rigor
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 dark:text-neutral-100 mt-2">
              Pilares de Ejecución
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 font-light leading-relaxed max-w-2xl">
              Brindamos servicios integrados de arquitectura, ingeniería y construcción ajustada. Diseñamos con precisión computarizada para garantizar obras seguras y duraderas en Colombia y Costa Rica.
            </p>
          </div>
        </div>

        {/* Minimalist Editorial Grid - No bulky cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80">
          {PILLARS.map((pillar, idx) => (
            <div key={pillar.id} className="group space-y-4">
              <div className="flex items-baseline justify-between border-b border-neutral-200/60 dark:border-neutral-800/60 pb-3">
                <span className="text-2xl font-mono font-light text-neutral-400 dark:text-neutral-500 group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">
                  0{idx + 1}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                  {pillar.subtitle.split(" ")[0]}
                </span>
              </div>

              <div>
                <h3 className="text-base font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mt-2 font-light">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
