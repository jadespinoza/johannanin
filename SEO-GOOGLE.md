# Indexación en Google — Johanna Nin

## URL actual y URL canónica

Mientras se utiliza Vercel, la dirección principal de esta versión es `https://johannanin.vercel.app/`. La etiqueta canonical, Open Graph, los datos estructurados, `robots.txt` y `sitemap.xml` apuntan a esa URL.

Cuando `johannanin.com` esté registrado y conectado al proyecto de Vercel, cambia de forma coordinada esas referencias a `https://johannanin.com/`, actualiza el sitemap y configura en Vercel un redireccionamiento permanente de la URL anterior a la nueva. No hagas el cambio de canonical antes de que el dominio nuevo responda correctamente por HTTPS.

## Pasos para solicitar indexación

1. Abre Google Search Console e inicia sesión con la cuenta que administrará la presencia web de Johanna.
2. Añade y verifica la propiedad `https://johannanin.vercel.app/` (tipo prefijo de URL) mientras ese sea el dominio público.
3. En el informe **Sitemaps**, envía `https://johannanin.vercel.app/sitemap.xml`.
4. En **Inspección de URL**, introduce `https://johannanin.vercel.app/`, ejecuta la prueba de URL publicada y selecciona **Solicitar indexación** si Google puede acceder a la página.
5. Revisa el informe **Páginas** para detectar bloqueos, errores o exclusiones.

Esta solicitud no garantiza indexación ni una fecha de aparición. Google decide de forma automática qué rastrear e indexar.

## Tras conectar el dominio .com

1. Añade `johannanin.com` al proyecto de Vercel y completa los registros DNS que Vercel indique.
2. Confirma que el dominio nuevo funcione con HTTPS antes de cambiar enlaces canónicos.
3. Redirige `johannanin.vercel.app` a `johannanin.com` con un redireccionamiento permanente (301/308) desde Vercel.
4. Actualiza canonical, Open Graph, JSON-LD, `robots.txt` y `sitemap.xml` para que todos usen el dominio nuevo.
5. Añade/verifica `https://johannanin.com/` en Search Console, envía el nuevo sitemap y solicita la inspección de la URL principal.

## Nota

El sitemap incluye por ahora la página principal porque el sitio es una landing page de una sola URL. No se deben incluir páginas o documentos que aún no existan o no estén autorizados para publicación.
