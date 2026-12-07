---
name: "ui-ux-audit"
description: >
  Auditoría integral de UI, UX, accesibilidad (WCAG AA), rendimiento visual,
  arquitectura de navegación y conversión para aplicaciones web React + Tailwind.
---

# Skill de Auditoría UI / UX — Estándar de Producción

Utiliza esta lista de verificación para auditar y corregir interfaces web antes de cada despliegue.

## 1. Navegación y Arquitectura de Información
- [ ] Existe navegación persistente o de fácil acceso en páginas largas (`> 4` secciones) con `scroll-mt-*` para evitar que la cabecera fija tape títulos.
- [ ] Incluye un enlace de salto (*skip link*) hacia el contenido principal para usuarios de teclado.
- [ ] Todos los enlaces internos (`#ancla`) corresponden a un `id` real en el DOM y las secciones con pestañas sincronizan su estado cuando se accede desde el menú.
- [ ] Máximo una acción primaria por bloque de decisión; evitar encabezados recargados o duplicados.

## 2. Accesibilidad (WCAG 2.1 AA)
- [ ] **Contraste:** Texto normal ≥ `4.5:1`, texto grande y componentes UI ≥ `3:1`. Evitar grises claros (`neutral-400` / `stone-300`) sobre fondos claros (`#fff`, `#faf3eb`).
- [ ] **Teclado y foco:** Toda tarjeta interactiva usa `<button>` o `<a>` nativo (nunca `<div onClick>` sin soporte de teclado) y muestra `:focus-visible` claro.
- [ ] **Modales y popovers:** Implementan `role="dialog"`, `aria-modal="true"`, cierre con `Escape`, cierre al hacer clic fuera, bloqueo de scroll del `body`, y `aria-label` en botones de ícono (`X`).
- [ ] **Formularios:** Cada `<input>`, `<select>`, `<textarea>` y slider `<input type="range">` tiene un `<label htmlFor>` vinculado a su `id`, más `aria-invalid` y mensajes de error accesibles (`role="alert"`).
- [ ] **Tabs y filtros:** Usan `role="tablist"` / `role="tab"` / `aria-selected` o `aria-pressed`.
- [ ] **Movimiento reducido:** Respetar `@media (prefers-reduced-motion: reduce)`.

## 3. Experiencia Móvil y Tacto (Responsive)
- [ ] Áreas táctiles de botones e íconos ≥ `36–44px` (`min-w-9 min-h-9` o superior).
- [ ] Ninguna tabla, modal o barra inferior horizontal se desborda en `360px–390px` (usar `flex-col sm:flex-row` y grillas adaptables `grid-cols-2 sm:grid-cols-4`).
- [ ] Controles de rango (`range`) ofrecen entrada numérica o atajos táctiles para precisión en pantallas móviles.
- [ ] Botones flotantes no bloquean contenido crítico y se ocultan al imprimir (`print:hidden`).

## 4. Consistencia Visual, Medios y Rendimiento
- [ ] Tipografías cargadas en `index.html` aplicadas realmente en CSS global sin peticiones duplicadas.
- [ ] Radios de borde, espaciado vertical y paleta acento unificados en todo el sitio.
- [ ] Números y métricas usan `tabular-nums` para evitar saltos horizontales.
- [ ] Imágenes usan `loading="lazy"`, `referrerPolicy="no-referrer"`, textos `alt` descriptivos y un estado visual de respaldo (*fallback*) si falla la carga.
- [ ] Vistas imprimibles (fichas técnicas / PDF) aíslan el documento mediante `@media print` en vez de imprimir la página entera.

## 5. Conversión y Flujos Reales (CRO)
- [ ] Cada CTA contextual lleva al usuario al formulario con los datos prellenados (*sector, fase o cálculo*).
- [ ] Los formularios validan datos antes de confirmar y siempre ofrecen un canal de envío real (API, WhatsApp o correo `mailto:`) en lugar de pantallas sin salida.
- [ ] Enlaces externos (`wa.me`, `tel:`, `mailto:`) usan `<a>` nativos en vez de `window.open` para evitar bloqueadores de ventanas emergentes.
