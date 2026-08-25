# Guía de publicación y generación del QR — App KAWSAY

Esta guía explica cómo poner la app **KAWSAY** en internet de forma **gratuita**, para que el código QR funcione en cualquier celular, tablet o computadora del mundo. Solo se necesita hacerlo **una vez**.

> Un archivo en tu computadora no se puede "escanear e instalar" desde otro celular. Para que el QR funcione en cualquier dispositivo, la app necesita vivir en una dirección web (https://...). Por eso publicamos primero y generamos el QR después — toma menos de 5 minutos.

## Opción recomendada: GitHub Pages (gratis, estable, ideal para un concurso escolar)

1. Crea una cuenta gratuita en https://github.com (si no tienes una).
2. Crea un repositorio nuevo, por ejemplo llamado `kawsay-ulpamache`. Márcalo como **público**.
3. Sube ahí **todo el contenido** de la carpeta `kawsay-app` (el archivo `index.html` debe quedar en la raíz del repositorio, no dentro de una subcarpeta): `index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js` y la carpeta `icons/`.
   - Puedes arrastrar los archivos directamente en la web de GitHub ("Add file" → "Upload files").
4. Ve a **Settings → Pages**. En "Source" selecciona la rama `main` y la carpeta `/root`. Guarda.
5. Espera 1-2 minutos. GitHub te dará un enlace como:
   `https://TU-USUARIO.github.io/kawsay-ulpamache/`
6. Abre ese enlace desde tu celular: debe aparecer la app KAWSAY y el botón "Instalar".

## Opción alternativa: Netlify Drop (aún más rápida)

1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `kawsay-app` completa (o el archivo `KAWSAY-app.zip` descomprimido) a la página.
3. En segundos obtendrás un enlace como `https://kawsay-ulpamache.netlify.app`.
4. Ese enlace ya funciona en cualquier dispositivo.

## Paso final: generar el código QR definitivo

1. Abre el archivo **`generador-qr.html`** (incluido en esta entrega) en cualquier navegador con internet — en tu celular o computadora.
2. Pega el enlace que obtuviste en el paso anterior (por ejemplo `https://tu-usuario.github.io/kawsay-ulpamache/`).
3. Presiona **"Generar código QR"** y luego **"Descargar QR en PNG"**.
4. Ese PNG es tu código QR oficial: pégalo en el Anexo A del portafolio, en afiches, y muéstralo el día de la sustentación.

## Verificación antes de presentar al jurado

- [ ] El enlace abre la app desde datos móviles y también desde otro WiFi (no solo desde tu propia red).
- [ ] Al escanear el QR desde un celular Android aparece el botón "Instalar" o el navegador ofrece "Agregar a pantalla de inicio".
- [ ] Desde un iPhone, al abrir el enlace en Safari, funciona "Compartir → Agregar a inicio" (en iPhone la instalación se hace así, no con un botón automático).
- [ ] La app abre correctamente incluso poniendo el celular en modo avión, después de haberla abierto una primera vez con internet (esto confirma que el modo sin conexión funciona).

## Mantenimiento futuro

Cualquier estudiante con acceso a la cuenta de GitHub o Netlify puede volver a subir una versión actualizada de los archivos cuando se agregue una nueva función a la app. El enlace y el QR **no cambian**, así que no será necesario reimprimir el código QR salvo que cambien de plataforma de hospedaje.
