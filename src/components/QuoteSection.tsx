import * as React from "react"
import { ArrowRight, CheckCircle, Check } from "lucide-react"

export default function QuoteSection() {
  const [sector, setSector] = React.useState("Residencial")
  const [area, setArea] = React.useState("200 - 500 m²")
  const [country, setCountry] = React.useState("Colombia")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)

  // Calculate live completion progress
  const progress = React.useMemo(() => {
    let score = 25
    if (name.trim().length >= 3) score += 25
    if (phone.trim().length >= 7) score += 25
    if (email.includes("@") && email.includes(".")) score += 15
    if (message.trim().length >= 5) score += 10
    return Math.min(100, score)
  }, [name, phone, email, message])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  // Pre-formatted WhatsApp message
  const waPhone = country === "Colombia" ? "573170784736" : "50671515605"
  const waText = encodeURIComponent(
    `Hola Arquicons, deseo cotizar un proyecto.\n• Sector: ${sector}\n• Área estimada: ${area}\n• País: ${country}\n• Nombre: ${name || 'Interesado'}\n• Detalle: ${message || 'Solicito contacto para asesoría'}`
  )
  const waDirectUrl = `https://wa.me/${waPhone}?text=${waText}`

  return (
    <section id="cotizar" className="py-28 sm:py-36 bg-[#faf3eb] text-neutral-900 border-t border-stone-200/70 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-red-600 font-medium block">
              Inicie su Proyecto
            </span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-900 leading-tight">
              Proyección & Viabilidad Técnica
            </h2>

            <p className="text-neutral-600 text-sm font-light leading-relaxed pt-2">
              Ingrese los parámetros de su obra. Nuestro equipo de ingenieros civiles y arquitectos evaluará la viabilidad normativa y presupuestal para presentarle una propuesta personalizada.
            </p>

            <div className="space-y-3 pt-6 border-t border-stone-200/80 text-xs font-mono text-neutral-600">
              <p>• Modelado computarizado 3D inicial sin compromiso.</p>
              <p>• Asesoría jurídica en licencias de construcción.</p>
              <p>• Cronograma y costos bajo metodología lean.</p>
            </div>

            <div className="pt-4">
              <a
                href={waDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-600 transition-colors border-b border-neutral-900 hover:border-red-600 pb-1"
              >
                <span>Atención Inmediata por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 text-red-600 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-xs">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle className="w-10 h-10 text-red-600 mx-auto" />
                <h3 className="text-2xl font-light text-neutral-900">Solicitud Recibida</h3>
                <p className="text-neutral-600 text-xs font-mono max-w-md mx-auto">
                  Un arquitecto o ingeniero de nuestra sede en {country} se comunicará con usted en menos de 24 horas.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 rounded-lg bg-[#faf3eb] border border-stone-200 text-xs font-mono uppercase tracking-wider text-neutral-900 hover:bg-white transition-colors"
                >
                  Nueva Solicitud
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Thin minimal progress line */}
                <div className="space-y-1.5 pb-2">
                  <div className="flex justify-between text-[11px] font-mono text-neutral-500">
                    <span>Completitud de solicitud</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="w-full bg-[#faf3eb] h-1 rounded-full overflow-hidden border border-stone-200/70">
                    <div
                      className="bg-red-600 h-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      Sector
                    </label>
                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600"
                    >
                      <option value="Residencial">Residencial</option>
                      <option value="Comercial">Comercial</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Hoteles">Hoteles</option>
                      <option value="EDS">Estación de Servicio</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      Área Estimada
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600"
                    >
                      <option value="Menos de 200 m²">Menos de 200 m²</option>
                      <option value="200 - 500 m²">200 - 500 m²</option>
                      <option value="500 - 2,000 m²">500 - 2,000 m²</option>
                      <option value="2,000 - 5,000 m²">2,000 - 5,000 m²</option>
                      <option value="Más de 5,000 m²">Más de 5,000 m²</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      País
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600"
                    >
                      <option value="Colombia">🇨🇴 Colombia</option>
                      <option value="Costa Rica">🇨🇷 Costa Rica</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                        Nombre / Empresa *
                      </label>
                      {name.trim().length >= 3 && <Check className="w-3 h-3 text-red-600" />}
                    </div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre o Razón Social"
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600 placeholder-neutral-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                        Teléfono / WhatsApp *
                      </label>
                      {phone.trim().length >= 7 && <Check className="w-3 h-3 text-red-600" />}
                    </div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+57 o +506..."
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600 placeholder-neutral-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                      Correo Electrónico *
                    </label>
                    {email.includes("@") && email.includes(".") && <Check className="w-3 h-3 text-red-600" />}
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contacto@empresa.com"
                    className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600 placeholder-neutral-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                    Descripción del Proyecto
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ubicación tentativa, alcance requerido o inquietudes..."
                    className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-200 text-neutral-900 text-xs font-mono focus:outline-none focus:border-red-600 placeholder-neutral-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest font-medium transition-all shadow-sm hover:shadow-md active:scale-[0.99]"
                  >
                    <span>Enviar Solicitud a Ingeniería</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
