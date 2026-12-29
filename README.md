# Página personal — Johanna Nin Cavallo

Sitio web estático, adaptable a móviles, tabletas y computadoras. Está construido con HTML, CSS y JavaScript nativo; no requiere instalación de dependencias ni servidor especial.

## Archivos

- `index.html`: estructura y contenido de la página.
- `css/styles.css`: estilos, diseño adaptable y temas claro/oscuro.
- `js/main.js`: selector de tema, menú móvil y comportamiento de contacto.
- `js/site-config.js`: configuración editable de WhatsApp.
- `assets/images/`: fotografías y afiche compartidos para esta página.
- `assets/favicon.svg`: icono del sitio.

## Ver la página

Abre `index.html` directamente en un navegador. También puedes subir toda la carpeta `johanna-nin-web` a un alojamiento estático.

## Publicación

La carpeta puede publicarse en GitHub Pages, Netlify, Vercel o cualquier hosting que sirva archivos estáticos. Mantén la estructura de carpetas y publica el contenido completo de `johanna-nin-web`.

## Cambiar el tema

El botón con el icono de sol/luna, en el encabezado, alterna entre tema claro y oscuro. La preferencia queda guardada en el navegador del visitante. En la primera visita se respeta la preferencia del sistema operativo.

## Habilitar WhatsApp cuando se confirme

Abre `js/site-config.js` y cambia:

```js
whatsapp: {
  enabled: false,
  url: "https://whatsapp.com/channel/0029Vb8vc2NG3R3rSU0iWY2w",
  label: "Canal de WhatsApp"
}
```

Por `enabled: true` cuando Johanna confirme que ese es el canal que desea publicar. Si prefiere un número personal o un enlace diferente, reemplaza también el valor de `url`.

## Revisiones recomendadas antes de publicar

1. Confirmar el nombre público y el enlace definitivo de cada cuenta social.
2. Confirmar las denominaciones exactas de títulos, estudios en curso y certificaciones. La página utiliza formulaciones generales donde los documentos presentan datos que deben validarse.
3. Confirmar que Johanna desea presentar públicamente su aspiración a regidora y el contenido de educación ciudadana.
4. Confirmar el permiso para utilizar las fotografías y el afiche proporcionados.
5. Confirmar el canal o número de WhatsApp antes de activarlo.
6. Revisar los textos de biografía y trayectoria con Johanna antes de hacer la web pública.

## Nota de contenido

El texto diferencia las actividades de FUNIJOCRIS de la participación ciudadana y de la aspiración política. Evita atribuir a una futura gestión municipal los programas realizados por la fundación.
