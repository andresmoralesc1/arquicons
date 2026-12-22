import TicketStubFooter from "@/components/ui/ticket-stub-footer"
import { BRAND_LOGOS } from "@/data/arquiconsData"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <TicketStubFooter
      minimal
      className="print:hidden"
      brand="ARQUICONS"
      wordmark="Arquicons"
      logoSrc={BRAND_LOGOS.corporate}
      logoAlt="Construcciones Arquicons — Arquitectos e Ingenieros S.A.S."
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
        "Bogotá D.C. · San José, Escazú",
        "Diseño BIM 3D · NSR-10 y CSCR",
        "Arquitectura e Ingeniería Constructora",
      ]}
      headline={["Proyectamos en 3D.", "Construimos con rigor."]}
      description="Firma colombo-costarricense de arquitectura, ingeniería estructural, trámites de curaduría y gerencia integral de obra."
      cta={{ label: "Cotizar proyecto", href: "#cotizar" }}
      linkGroups={[
        {
          title: "Especialidades",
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
            { label: "Bogotá · +57 317 078 4736", href: "tel:+573170784736" },
            { label: "Fijo · (601) 549 9263", href: "tel:+576015499263" },
            { label: "San José · +506 715 156 05", href: "tel:+50671515605" },
            { label: "contacto@arquicons.co", href: "mailto:contacto@arquicons.co" },
            {
              label: "WhatsApp Colombia",
              href: "https://wa.me/573170784736?text=Hola%20Arquicons,%20quisiera%20cotizar%20un%20proyecto%20de%20construcción%20en%20Colombia.",
            },
            {
              label: "WhatsApp Costa Rica",
              href: "https://wa.me/50671515605?text=Hola%20Arquicons,%20quisiera%20información%20sobre%20proyectos%20en%20Costa%20Rica.",
            },
          ],
        },
      ]}
      offices={[
        {
          label: "Sede Bogotá D.C.",
          detail: "Calle 130 N° 58-20, Of. 301-303 · C.C. Plaza Aventura",
        },
        {
          label: "Sede San José, CR",
          detail: "Centro Corporativo Plaza Roble, Edif. 5 · San Rafael de Escazú",
        },
      ]}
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
      accent="#dc2626"
      accentDeep="#b91c1c"
      accentInk="#f4ece1"
      fontSans='"Plus Jakarta Sans", "Bricolage Grotesque", system-ui, sans-serif'
      fontSerif='"Newsreader", Georgia, "Times New Roman", serif'
      fontMono='ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
      serifWeight={500}
      halftone={true}
    />
  )
}
