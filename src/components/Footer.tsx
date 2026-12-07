import TicketStubFooter from "@/components/ui/ticket-stub-footer"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <TicketStubFooter
      brand="ARQUICONS"
      wordmark="Arquicons"
      company="ARQUICONS S.A.S."
      year={currentYear}
      sections={[
        { label: "Pilares", href: "#pilares" },
        { label: "BIM 3D", href: "#comparador-3d" },
        { label: "Sectores", href: "#sectores" },
        { label: "Proceso", href: "#proceso" },
        { label: "Obras", href: "#proyectos" },
        { label: "Calculadora", href: "#calculadora" },
        { label: "Sedes", href: "#sedes" },
        { label: "Cotizar", href: "#cotizar" },
      ]}
      defaultSection={0}
      eyebrow={[
        "Diseño BIM 3D · Colombia y Costa Rica",
        "Normativa NSR-10 · CSCR 2010/2014",
        "ISO 9001 · Gerencia integral de obra",
      ]}
      headline={["Diseñamos en 3D.", "Construimos precisión."]}
      description="Firma interdisciplinaria de arquitectos e ingenieros constructores. Especialistas en modelado BIM, cálculo sismorresistente, licencias de curaduría y ejecución de obra en Bogotá y San José."
      cta={{ label: "Cotizar proyecto", href: "#cotizar" }}
      linkGroups={[
        {
          title: "Sectores",
          links: [
            { label: "Residencial", href: "#sectores" },
            { label: "Comercial y Oficinas", href: "#sectores" },
            { label: "Industrial y Bodegas", href: "#sectores" },
            { label: "Infraestructura Hotelera", href: "#sectores" },
            { label: "Estaciones EDS", href: "#proyectos" },
            { label: "Portafolio de Obras", href: "#proyectos" },
          ],
        },
        {
          title: "Contacto",
          links: [
            { label: "COL +57 317 078 4736", href: "tel:+573170784736" },
            { label: "Fijo (601) 549 9263", href: "tel:+576015499263" },
            { label: "CRI +506 715 156 05", href: "tel:+50671515605" },
            { label: "contacto@arquicons.co", href: "mailto:contacto@arquicons.co" },
            {
              label: "WhatsApp Bogotá",
              href: "https://wa.me/573170784736?text=Hola%20Arquicons,%20quisiera%20cotizar%20un%20proyecto%20de%20construcción%20en%20Colombia.",
            },
            {
              label: "WhatsApp San José",
              href: "https://wa.me/50671515605?text=Hola%20Arquicons,%20quisiera%20información%20sobre%20proyectos%20en%20Costa%20Rica.",
            },
          ],
        },
      ]}
      statusLabels={["En línea", "En pausa"]}
      statusCaption="Estudio Binacional"
      statusHints={["· pausar", "· activar"]}
      count={85000}
      countLabel="m² Construidos"
      rate={0}
      stubTip="Sellar"
      stubAriaLabel="Sellar plano y lanzar pulso en el globo de cobertura"
      blurb="Sede Bogotá: Calle 130 N° 58-20, Of. 301-303 (4°43′N 74°04′W). Sede San José: Plaza Roble Edif. 5, Escazú (9°56′N 84°08′W). Arquitectura e Ingeniería Constructora."
      legal={[
        { label: "Todos los derechos reservados" },
        { label: "Bogotá · San José", href: "#sedes" },
        { label: "NSR-10 · CSCR", href: "#pilares" },
      ]}
      backToTopLabel="Volver al inicio de la página"
      topTarget="page"
      background="#181716"
      ink="#f4ece1"
      muted="#9c9488"
      accent="#f05431"
      accentDeep="#cc3e20"
      accentInk="#181716"
      fontSans='"Plus Jakarta Sans", "Bricolage Grotesque", system-ui, sans-serif'
      fontSerif='"Newsreader", Georgia, "Times New Roman", serif'
      fontMono='ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
      serifWeight={500}
      halftone={true}
    />
  )
}
