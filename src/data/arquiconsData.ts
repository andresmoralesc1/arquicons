export interface Project {
  id: string
  title: string
  category: 'Residencial' | 'Comercial' | 'Industrial' | 'EDS'
  location: string
  city: string
  country: 'Colombia' | 'Costa Rica'
  area: string
  year: string
  image: string
  description: string
  tags: string[]
}

export interface ServiceDetail {
  id: string
  title: string
  subtitle: string
  tagline: string
  description: string
  secondaryDescription: string
  features: string[]
  image: string
  logo?: string
  stats: { value: string; label: string }
}

export interface Pillar {
  id: string
  title: string
  subtitle: string
  description: string
  icon: 'ShieldCheck' | 'Box' | 'Layers' | 'TrendingUp'
  color: string
}

export const PILLARS: Pillar[] = [
  {
    id: 'seguridad',
    title: 'SEGURIDAD INTEGRAL',
    subtitle: 'Gestión y Mitigación de Riesgos',
    description: 'Gestionamos y controlamos rigurosamente los riesgos asociados a la construcción. Aseguramos accesos, control de materiales y la integridad física de cada colaborador.',
    icon: 'ShieldCheck',
    color: 'from-emerald-500/20 to-emerald-500/5',
  },
  {
    id: 'diseno-3d',
    title: 'MODELADO & DISEÑO 3D BIM',
    subtitle: 'Fotorrealismo y Precisión Digital',
    description: 'La simulación computarizada 3D garantiza exactitud milimétrica antes de verter el primer metro de concreto, optimizando presupuestos y evitando sobrecostos.',
    icon: 'Box',
    color: 'from-blue-500/20 to-blue-500/5',
  },
  {
    id: 'desarrollo',
    title: 'DESARROLLO & LEAN CONSTRUCTION',
    subtitle: 'Sincronización Multidisciplinaria',
    description: 'Procesos de trabajo estandarizados bajo filosofía lean que articulan arquitectos, ingenieros civiles y especialistas para cumplir cronogramas sin demoras.',
    icon: 'Layers',
    color: 'from-amber-500/20 to-amber-500/5',
  },
  {
    id: 'proyeccion',
    title: 'PROYECCIÓN & SOSTENIBILIDAD',
    subtitle: 'Obras de Larga Durabilidad',
    description: 'Diseñamos estructuras preparadas para la evolución tecnológica, con criterios de eficiencia energética y materiales de máxima durabilidad probada en el tiempo.',
    icon: 'TrendingUp',
    color: 'from-red-500/20 to-red-500/5',
  },
]

export const SERVICES: ServiceDetail[] = [
  {
    id: 'residencial',
    title: 'Arquitectura Residencial',
    subtitle: 'Unifamiliar y Multifamiliar',
    tagline: 'Viviendas de autor diseñadas a la medida con acabados premium y sostenibilidad.',
    description: 'Respaldados por más de 18 años de experiencia en el sector residencial colombiano y centroamericano, en ARQUICONS gestionamos desde el anteproyecto hasta la entrega de llaves.',
    secondaryDescription: 'Materializamos visiones exclusivas creando hogares de alto valor estético, confort térmico-acústico y plusvalía garantizada.',
    features: [
      'Construcción de mansiones y fincas campestres',
      'Diseño y edificación de viviendas personalizadas',
      'Casas unifamiliares con tecnología bioclimática',
      'Edificios multifamiliares y complejos habitacionales',
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    stats: { value: '45,000+', label: 'm² residenciales edificados' },
  },
  {
    id: 'comercial',
    title: 'Construcción Comercial',
    subtitle: 'Oficinas, Sedes & Retail',
    tagline: 'Espacios corporativos de alto desempeño que elevan la productividad y la imagen de marca.',
    description: 'Desde la estimación analítica de costos hasta la puesta en marcha, desarrollamos proyectos comerciales a tiempo con el menor impacto en las operaciones de su empresa.',
    secondaryDescription: 'Entornos adaptables a la transformación tecnológica constante con certificaciones de seguridad y calidad exigentes.',
    features: [
      'Torres y plantas de oficinas corporativas',
      'Consultorios médicos y clínicas de salud',
      'Locales y centros comerciales de gran afluencia',
      'Remodelación y acondicionamiento interior exprés',
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    stats: { value: '98%', label: 'Puntualidad en entrega de cronogramas' },
  },
  {
    id: 'industrial',
    title: 'Arquitectura Industrial',
    subtitle: 'Bodegas & Plantas de Proceso',
    tagline: 'Estructuras industriales de alta capacidad adaptadas a procesos productivos complejos.',
    description: 'Diseñamos y construimos parques y centros industriales de más de 5.000 m² con estrictos protocolos de ingeniería estructural, resistencia sísmica y seguridad contra incendios.',
    secondaryDescription: 'Flujos operativos eficientes, pavimentos industriales de alta resistencia y facilidades de maniobra para transporte pesado.',
    features: [
      'Bodegas logísticas y centros de distribución (CEDI)',
      'Plantas de manufactura, transformación y ensamble',
      'Edificios de parqueaderos y talleres de gran escala',
      'Cumplimiento de códigos locales e internacionales',
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    stats: { value: '>5,000 m²', label: 'Capacidad por proyecto industrial' },
  },
  {
    id: 'hoteles',
    title: 'Infraestructura Hotelera',
    subtitle: 'Hoteles Urbanos & Resorts',
    tagline: 'Soluciones integrales de hospitalidad que combinan confort de lujo y rápidos retornos de inversión.',
    description: 'Ofrecemos sistemas constructivos vanguardistas que reducen el tiempo de respuesta frente a la construcción tradicional, acelerando la apertura y monetización del hotel.',
    secondaryDescription: 'Integración paisajística, piscinas sin fin, zonas húmedas y acústica especializada para huéspedes.',
    features: [
      'Hoteles corporativos y urbanos contemporáneos',
      'Diseño y construcción de piscinas y zonas de spa',
      'Distribución óptima de suites y áreas de servicio',
      'Remodelación integral de complejos turísticos activos',
    ],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    stats: { value: '-25%', label: 'Menor tiempo de ejecución con modulación' },
  },
  {
    id: 'eds',
    title: 'Estaciones de Servicio (EDS)',
    subtitle: 'Infraestructura Energética & Combustibles',
    tagline: 'Diseño, licenciamiento y construcción integral de estaciones de servicio y zonas comerciales anexas.',
    description: 'Contamos con una división especializada en ingeniería para estaciones de servicio (EDS), abarcando marquesinas estructurales, tanques subterráneos, islas de despacho y normativa de seguridad industrial.',
    secondaryDescription: 'Desarrollamos proyectos llave en mano para combustibles líquidos, gas natural comprimido (GNC) y tiendas de conveniencia de alto flujo vehicular.',
    features: [
      'Marquesinas estructurales metálicas y cubiertas de gran luz',
      'Obra civil para tanques subterráneos y tubería hermética',
      'Islas de despacho, patios de maniobra y zonas de conveniencia',
      'Licenciamiento ambiental, urbanístico y seguridad industrial',
    ],
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    logo: '/assets/aistudio/Logo_Estaciones_de_Servicio_ALTA_CALIDAD_54409cfc.png',
    stats: { value: '100%', label: 'Cumplimiento normativo de seguridad' },
  },
]

export const BRAND_LOGOS = {
  corporate: '/assets/aistudio/Logo_Arquicons_Original_PNG_ae21584f.png',
  eds: '/assets/aistudio/Logo_Estaciones_de_Servicio_ALTA_CALIDAD_54409cfc.png',
  edsSilver: '/assets/aistudio/Logo_Estaciones_de_Servicio_Plata_ALTA_CALIDAD_be1d55a1.png',
} as const

export const PROJECTS: Project[] = [
  {
    id: 'green-hills',
    title: 'Estación de Servicio Green Hills',
    category: 'EDS',
    location: 'Sector Norte, Tunja',
    city: 'Tunja',
    country: 'Colombia',
    area: '3,800 m²',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    description: 'Ingeniería, marquesinas estructurales y desarrollo integral de estación de servicio vehicular y zona de servicios comerciales complementarios.',
    tags: ['Ingeniería Estructural', 'EDS', 'Comercial', 'Seguridad Industrial'],
  },
  {
    id: 'puerto-aguadulce',
    title: 'Alero & Bodega Puerto Aguadulce',
    category: 'Industrial',
    location: 'Terminal Portuaria',
    city: 'Buenaventura',
    country: 'Colombia',
    area: '6,200 m²',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    description: 'Estructura metálica de gran luz y cubierta industrial especializada para operaciones portuarias de alto tonelaje bajo ambiente salino de alta corrosión.',
    tags: ['Estructura Metálica', 'Logística', 'Industrial Portuario'],
  },
  {
    id: 'castle-del-lago',
    title: 'Castle del Lago 1',
    category: 'Residencial',
    location: 'Sector El Lago',
    city: 'Bogotá D.C.',
    country: 'Colombia',
    area: '4,500 m²',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    description: 'Edificio residencial multifamiliar contemporáneo con diseño bioclimático, terrazas verdes, semisótano de parqueaderos y acabados de lujo.',
    tags: ['Multifamiliar', 'Diseño 3D', 'Vivienda Urbana'],
  },
  {
    id: 'toro-gas',
    title: 'Estación Toro Gas',
    category: 'EDS',
    location: 'Av. Primera de Mayo',
    city: 'Bogotá D.C.',
    country: 'Colombia',
    area: '2,900 m²',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=1200&q=80',
    description: 'Remodelación integral y ampliación de EDS con tanques subterráneos, isla de gas natural comprimido y locales de conveniencia.',
    tags: ['EDS', 'Infraestructura Urbana', 'Licenciamiento'],
  },
  {
    id: 'altos-del-nogal',
    title: 'Altos del Nogal',
    category: 'Residencial',
    location: 'Zona Campestre',
    city: 'Moniquirá',
    country: 'Colombia',
    area: '5,800 m²',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    description: 'Conjunto campestre residencial de casas personalizadas integradas a la topografía de ladera con vistas panorámicas.',
    tags: ['Vivienda Campestre', 'Topografía', 'Sostenible'],
  },
  {
    id: 'casa-jamundi',
    title: 'Residencia Privada Jamundí',
    category: 'Residencial',
    location: 'Condominio Campestre',
    city: 'Jamundí',
    country: 'Colombia',
    area: '620 m²',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Vivienda unifamiliar de autor con piscina desbordante, ventilación cruzada natural y modelado 3D de alta fidelidad.',
    tags: ['Unifamiliar', 'Piscina', 'Acabados Premium'],
  },
  {
    id: 'centro-empresarial-130',
    title: 'Centro Empresarial Plaza 130',
    category: 'Comercial',
    location: 'Sector Suba - Calle 130',
    city: 'Bogotá D.C.',
    country: 'Colombia',
    area: '3,400 m²',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    description: 'Plantas corporativas flexibles con fachada termoacústica, cableado estructurado de alta densidad y lobby de doble altura.',
    tags: ['Oficinas', 'Diseño BIM 3D', 'Comercial'],
  },
]

export const LOCATIONS = [
  {
    country: 'Colombia',
    flag: '🇨🇴',
    title: 'Sede Principal Bogotá',
    address: 'Calle 130 N° 58 – 20, Oficinas 301 - 303',
    landmark: 'C.C. Plaza Aventura',
    city: 'Bogotá D.C., Colombia',
    phone: '(601) 549 9263 / 535 4208',
    telHref: 'tel:+576015499263',
    whatsapp: '+57 317 078 4736',
    whatsappLink: 'https://wa.me/573170784736?text=Hola%20Arquicons,%20quisiera%20cotizar%20un%20proyecto%20de%20construcción%20en%20Colombia.',
    hours: 'Lunes a Viernes: 8:00 AM - 5:00 PM | Sábados: 7:00 AM - 12:00 PM',
    emails: ['contacto@arquicons.co', 'comercial1@arquicons.co'],
  },
  {
    country: 'Costa Rica',
    flag: '🇨🇷',
    title: 'Sede San José Costa Rica',
    address: 'Centro Corporativo Plaza Roble, Edificio 5',
    landmark: 'San Rafael de Escazú',
    city: 'San José, Costa Rica',
    phone: '+506 715 156 05',
    telHref: 'tel:+50671515605',
    whatsapp: '+506 715 156 05',
    whatsappLink: 'https://wa.me/50671515605?text=Hola%20Arquicons,%20quisiera%20información%20sobre%20proyectos%20en%20Costa%20Rica.',
    hours: 'Lunes a Viernes: 8:00 AM - 5:00 PM',
    emails: ['ConstruccionesBanaya@outlook.com', 'contacto@arquicons.co'],
  },
]
