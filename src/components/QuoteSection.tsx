import * as React from "react"
import { ArrowRight, CheckCircle, Check, Mail, MessageSquare } from "lucide-react"

export interface QuotePrefill {
  sector?: string
  area?: string
  country?: string
  message?: string
  timestamp?: number
}

interface QuoteSectionProps {
  prefill?: QuotePrefill | null
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function QuoteSection({ prefill }: QuoteSectionProps) {
  const [sector, setSector] = React.useState(prefill?.sector ?? "Residencial")
  const [area, setArea] = React.useState(prefill?.area ?? "200 - 500 m²")
  const [country, setCountry] = React.useState(prefill?.country ?? "Colombia")
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [message, setMessage] = React.useState(prefill?.message ?? "")
  const [errors, setErrors] = React.useState<FormErrors>({})
  const [submitted, setSubmitted] = React.useState(false)

  const progress = React.useMemo(() => {
    let score = 25
    if (name.trim().length >= 3) score += 25
    if (phone.replace(/\D/g, "").length >= 7) score += 25
    if (EMAIL_RE.test(email.trim())) score += 15
    if (message.trim().length >= 5) score += 10
    return Math.min(100, score)
  }, [name, phone, email, message])

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (name.trim().length < 3) {
      next.name = "Ingresa tu nombre o razón social (mínimo 3 caracteres)."
    }
    if (phone.replace(/\D/g, "").length < 7) {
      next.phone = "Ingresa un número de teléfono o WhatsApp válido (mínimo 7 dígitos)."
    }
    if (!EMAIL_RE.test(email.trim())) {
      next.email = "Ingresa un correo electrónico con formato válido."
    }
    return next
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setName("")
    setEmail("")
    setPhone("")
    setMessage("")
    setErrors({})
    setSubmitted(false)
  }

  const waPhone = country === "Colombia" ? "573170784736" : "50671515605"
  const summaryBody = `Hola Arquicons, solicito evaluación técnica para un proyecto:\n• Sector: ${sector}\n• Área estimada: ${area}\n• País: ${country}\n• Nombre / Empresa: ${name || "Interesado"}\n• Teléfono: ${phone || "Por confirmar"}\n• Correo: ${email || "Por confirmar"}\n• Detalle: ${message || "Solicito contacto para asesoría"}`
  const waDirectUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(summaryBody)}`
  const mailtoUrl = `mailto:contacto@arquicons.co?subject=${encodeURIComponent(
    `Solicitud de Cotización (${sector} · ${country})`,
  )}&body=${encodeURIComponent(summaryBody)}`

  return (
    <section
      id="cotizar"
      className="py-24 sm:py-32 bg-[#faf3eb] text-neutral-900 border-t border-stone-200/80 relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-red-700 font-medium block">
              Inicie su Proyecto
            </span>
            <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-neutral-900 leading-tight">
              Proyección y Viabilidad Técnica
            </h2>

            <p className="text-neutral-700 text-sm sm:text-base leading-relaxed pt-1">
              Ingrese los parámetros de su obra. Nuestro equipo de ingenieros civiles y arquitectos evaluará la viabilidad normativa y presupuestal para presentarle una propuesta personalizada.
            </p>

            <ul className="space-y-2.5 pt-5 border-t border-stone-200 text-xs font-mono text-neutral-700">
              <li>· Modelado computarizado 3D inicial sin compromiso.</li>
              <li>· Asesoría jurídica en licencias de construcción.</li>
              <li>· Cronograma y costos bajo metodología lean.</li>
            </ul>

            <div className="pt-3">
              <a
                href={waDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-900 hover:text-red-700 transition-colors border-b border-neutral-900 hover:border-red-700 pb-1"
              >
                <span>Atención Inmediata por WhatsApp</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-red-700 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-xs">
            {submitted ? (
              <div className="py-8 sm:py-10 space-y-6" role="status" aria-live="polite">
                <div className="text-center space-y-3">
                  <CheckCircle className="w-10 h-10 text-red-600 mx-auto" aria-hidden="true" />
                  <h3 className="text-2xl font-light text-neutral-900">Resumen Listo para Envío</h3>
                  <p className="text-neutral-600 text-sm max-w-md mx-auto">
                    Elige tu canal preferido para enviar esta ficha directamente a nuestra dirección técnica en {country}.
                  </p>
                </div>

                <div className="bg-[#faf3eb] border border-stone-200 rounded-lg p-4 text-xs font-mono text-neutral-700 space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-neutral-600">Solicitante:</span>
                    <span className="font-semibold text-neutral-900 text-right">{name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-neutral-600">Proyecto:</span>
                    <span className="font-semibold text-neutral-900 text-right">
                      {sector} · {area} ({country})
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-neutral-600">Contacto:</span>
                    <span className="font-semibold text-neutral-900 text-right">
                      {phone} · {email}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={waDirectUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-mono uppercase tracking-wider font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar por Correo</span>
                  </a>
                </div>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider text-neutral-600 hover:text-neutral-950 underline underline-offset-4 transition-colors"
                  >
                    Preparar nueva solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1.5 pb-2">
                  <div className="flex justify-between text-xs font-mono text-neutral-600">
                    <span>Completitud de solicitud</span>
                    <span className="tabular-nums font-medium">{progress}%</span>
                  </div>
                  <div
                    className="w-full bg-[#faf3eb] h-1.5 rounded-full overflow-hidden border border-stone-200"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Porcentaje de completitud del formulario"
                  >
                    <div
                      className="bg-red-600 h-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-sector"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-700"
                    >
                      Sector
                    </label>
                    <select
                      id="quote-sector"
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-300 text-neutral-900 text-xs font-mono focus:border-red-600"
                    >
                      <option value="Residencial">Residencial</option>
                      <option value="Comercial">Comercial</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Hoteles">Hoteles</option>
                      <option value="EDS">Estación de Servicio</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-area"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-700"
                    >
                      Área Estimada
                    </label>
                    <select
                      id="quote-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-300 text-neutral-900 text-xs font-mono focus:border-red-600"
                    >
                      <option value="Menos de 200 m²">Menos de 200 m²</option>
                      <option value="200 - 500 m²">200 - 500 m²</option>
                      <option value="500 - 2,000 m²">500 - 2,000 m²</option>
                      <option value="2,000 - 5,000 m²">2,000 - 5,000 m²</option>
                      <option value="Más de 5,000 m²">Más de 5,000 m²</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-country"
                      className="block text-xs font-mono uppercase tracking-wider text-neutral-700"
                    >
                      País
                    </label>
                    <select
                      id="quote-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-300 text-neutral-900 text-xs font-mono focus:border-red-600"
                    >
                      <option value="Colombia">Colombia</option>
                      <option value="Costa Rica">Costa Rica</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="quote-name"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-700"
                      >
                        Nombre / Empresa *
                      </label>
                      {name.trim().length >= 3 && (
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      )}
                    </div>
                    <input
                      id="quote-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "quote-name-error" : undefined}
                      placeholder="Nombre o Razón Social"
                      className={`w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border text-neutral-900 text-xs font-mono placeholder-neutral-500 ${
                        errors.name ? "border-red-600" : "border-stone-300 focus:border-red-600"
                      }`}
                    />
                    {errors.name && (
                      <p id="quote-name-error" className="text-xs text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="quote-phone"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-700"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      {phone.replace(/\D/g, "").length >= 7 && (
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      )}
                    </div>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value)
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }))
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "quote-phone-error" : undefined}
                      placeholder="+57 300... o +506..."
                      className={`w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border text-neutral-900 text-xs font-mono placeholder-neutral-500 ${
                        errors.phone ? "border-red-600" : "border-stone-300 focus:border-red-600"
                      }`}
                    />
                    {errors.phone && (
                      <p id="quote-phone-error" className="text-xs text-red-700" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="quote-email"
                      className="text-xs font-mono uppercase tracking-wider text-neutral-700"
                    >
                      Correo Electrónico *
                    </label>
                    {EMAIL_RE.test(email.trim()) && (
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    )}
                  </div>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "quote-email-error" : undefined}
                    placeholder="contacto@empresa.com"
                    className={`w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border text-neutral-900 text-xs font-mono placeholder-neutral-500 ${
                      errors.email ? "border-red-600" : "border-stone-300 focus:border-red-600"
                    }`}
                  />
                  {errors.email && (
                    <p id="quote-email-error" className="text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-message"
                    className="block text-xs font-mono uppercase tracking-wider text-neutral-700"
                  >
                    Descripción del Proyecto
                  </label>
                  <textarea
                    id="quote-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ubicación tentativa, alcance requerido o inquietudes..."
                    className="w-full px-3 py-2.5 rounded-lg bg-[#faf3eb] border border-stone-300 text-neutral-900 text-xs font-mono focus:border-red-600 placeholder-neutral-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest font-medium transition-colors shadow-sm"
                  >
                    <span>Preparar Solicitud para Ingeniería</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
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
