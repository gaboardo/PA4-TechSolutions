# TechSolutions - PA4 Desarrollo Web

Sitio web multipágina para la empresa ficticia **TechSolutions** (soluciones tecnológicas), desarrollado como Producto Académico 4 (PA4) del curso Diseño y Desarrollo Web (ISIL).

## 📁 Estructura del Proyecto

```
PA4/
├── index.html          # Página principal: Hero, carrusel, beneficios, servicios destacados, stats, proceso, video
├── nosotros.html       # Página institucional: Historia, misión/visión/valores, video, equipo, hitos
├── productos.html      # Catálogo de servicios: Filtros, tarjetas Bootstrap, tabla comparativa
├── contacto.html       # Contacto: Formulario validado, tabla de tarifas, mapa Google Maps
├── css/
│   └── style.css       # Hoja de estilos personalizada (identidad visual propia + overrides Bootstrap)
├── js/
│   └── main.js         # Interacciones: scroll reveal, contadores, filtros, formulario, botón arriba
├── img/
│   ├── banner1.svg     # Hero background
│   ├── banner2.svg     # Page headers background
│   ├── banner3.svg     # Cloud/Security banner
│   ├── nosotros.svg    # Equipo illustration
│   ├── poster.svg      # Video poster
│   └── producto1-6.svg # Service illustrations
└── video/
    └── techsolutions.mp4   # Video institucional local
```

## ✅ Requisitos de la Rúbrica Cubiertos

| Criterio | Implementación |
|----------|----------------|
| **Estructura HTML semántica** | `header`, `nav`, `main`, `section`, `article`, `aside`, `footer` en todas las páginas |
| **4 páginas HTML** | `index.html`, `nosotros.html`, `productos.html`, `contacto.html` |
| **CSS personalizado** | `css/style.css` con variables, animaciones `@keyframes`, transiciones, transforms, filtros |
| **Bootstrap 5 (CDN)** | Grid (`container`, `row`, `col`), Navbar, Cards, Carousel, Buttons, Alerts, Forms, Tables, Breadcrumbs, Modals |
| **Formulario de contacto** | Validación HTML5 + JS, campos: texto, email, tel, select, textarea, checkbox |
| **Tabla HTML** | Tarifas referenciales en `contacto.html` + Guía de tecnologías en `productos.html` |
| **Mapa interactivo** | Google Maps iframe en `contacto.html` |
| **Video** | `<video controls poster>` local en `index.html` y `nosotros.html` |
| **Listas** | `<ul>` (beneficios, valores, checklists) y `<ol>` (proceso, hitos) |
| **Hipervínculos** | Internos (nav, footer, CTAs) y externos (redes, links de referencia) |
| **Posicionamiento CSS** | `sticky` (navbar), `fixed` (botón arriba), `relative/absolute` (badges, decoraciones) |
| **Animaciones @keyframes** | `aparecer`, `flotar`, `pulso`, `girar`, `brillo` |
| **Transiciones/Hover/Filtros** | Tarjetas, botones, imágenes, iconos, mapa, video |
| **Responsive** | Media queries `@media (max-width: 991.98px)` y `@media (max-width: 575.98px)` |
| **Navegación entre páginas** | Navbar consistente con enlace activo por página |
| **Identidad visual coherente** | Paleta azul/cian/púrpura, tipografías Space Grotesk + Inter, sombras y radios unificados |

## 🎨 Paleta de Colores (Variables CSS)

```css
--azul-oscuro: #0f172a;      /* Fondo principal, textos oscuros */
--azul: #1e293b;             /* Navbar, tablas, secciones oscuras */
--cian: #06b6d4;             /* Color principal de acción/acento */
--cian-claro: #22d3ee;       /* Hover estados */
--purpura: #8b5cf6;          /* Color secundario/gradientes */
--verde: #10b981;            /* Estados éxito */
--naranja: #f59e0b;          /* Alertas/advertencias */
--blanco: #f8fafc;           /* Fondos claros */
```

## 🛠 Tecnologías Utilizadas

- **HTML5** semántico
- **CSS3** personalizado (sin frameworks CSS propios, solo Bootstrap como base)
- **Bootstrap 5.3.3** (vía CDN jsDelivr)
- **Bootstrap Icons 1.11.3** (vía CDN)
- **Google Fonts**: Space Grotesk (títulos) + Inter (cuerpo)
- **JavaScript vanilla (ES6+)** - sin jQuery ni dependencias externas
- **SVG** para todas las ilustraciones (escalables, ligeras)

## 🚀 Cómo Ejecutar

1. Clona o descarga la carpeta `PA4`
2. Abre `index.html` con doble clic (funciona con `file://` sin servidor)
3. Navega entre páginas usando el menú superior

> **Nota**: El mapa de Google Maps y las fuentes de Google Fonts requieren conexión a internet. El video y las imágenes son locales.

## 📱 Responsive Breakpoints

- **Desktop**: ≥ 992px (layout completo, grid 3-4 columnas)
- **Tablet**: 576px - 991px (grid 2 columnas, padding reducido)
- **Móvil**: < 576px (stack vertical, textos alineados a la izquierda, carrusel reducido)

## 📹 Video Institucional

El video `techsolutions.mp4` se reproduce nativamente con la etiqueta `<video controls poster>`. Incluye poster SVG personalizado como imagen de portada.

## 👨‍💻 Autor

**Gabriel Izquierdo** - Estudiante ISIL - Curso Diseño y Desarrollo Web (30089) - PA4

---

*Proyecto académico con marca ficticia. Todas las imágenes son SVG generadas para el proyecto. Video de archivo local.*