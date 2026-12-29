# Página personal — Johanna Nin Cavallo

Sitio web estático, adaptable a móviles, tabletas y computadoras. Construido con HTML, CSS y JavaScript nativo, sin dependencias de compilación.

## Estructura

- `index.html`: contenido, metadatos SEO y datos estructurados.
- `css/styles.css`: diseño responsive y temas claro/oscuro.
- `js/main.js`: navegación móvil, tema, WhatsApp opcional y galería de documentos.
- `js/site-config.js`: configuración de WhatsApp.
- `assets/images/`: fotografías y afiche proporcionados.
- `assets/certificates/`: carpeta para diplomas y certificados autorizados.
- `data/certificates.json`: catálogo de documentos públicos.
- `robots.txt` y `sitemap.xml`: descubrimiento por buscadores.
- `SEO-GOOGLE.md`: pasos de Search Console y futura migración al dominio propio.

## Jerarquía pública del perfil

1. FUNIJOCRIS — presidenta y compromiso social.
2. Movimiento ECO — presidenta y acción comunitaria.
3. Jonin Beauty Center / Jonin Beauty & Stetic — emprendimiento personal e independiente.
4. Formación, trayectoria profesional y educación ciudadana.

La presentación diferencia el trabajo institucional de FUNIJOCRIS y Movimiento ECO de la actividad emprendedora personal.

## Diplomas y certificados

Coloca los archivos autorizados dentro de `assets/certificates/` y registra cada documento en `data/certificates.json`. Consulta `assets/certificates/README.md` para el formato. No se han agregado diplomas ficticios: la sección se mantiene vacía hasta que se proporcionen documentos reales. Revisa los datos personales que puedan aparecer en los certificados antes de hacerlos públicos.

## Tema visual

El botón sol/luna cambia entre modo claro y oscuro y recuerda la selección del visitante. La primera visita respeta la preferencia del sistema operativo.

## WhatsApp

El enlace de WhatsApp sigue desactivado en `js/site-config.js` hasta que Johanna confirme si desea publicar ese canal o un contacto personal.

## SEO e indexación

La web tiene metadatos para buscadores y redes, canonical, datos estructurados de Persona y Organizaciones, `robots.txt` y `sitemap.xml`. Sigue los pasos de `SEO-GOOGLE.md` para verificar la propiedad y solicitar rastreo desde Google Search Console. El rastreo o la indexación no pueden garantizarse.

La canonical actual es `https://johannanin.vercel.app/`. Cuando el dominio `johannanin.com` esté conectado y operativo, actualiza coordinadamente todas las referencias descritas en `SEO-GOOGLE.md` y configura el redireccionamiento permanente en Vercel.
