# Lima Doorway Partners

Aplicación Angular standalone con Tailwind CSS, Lucide y fuentes locales. Usar Node 24 y npm.

- `npm ci` instala las versiones del archivo de bloqueo.
- `npm start` abre el servidor local en http://localhost:4200.
- `npm run build` genera `dist/limadoorway/browser`.
- `npm test` compila y prueba la aplicación con Chrome instalado. Intercepta el POST sin contactar a Netlify.
- `npm run map` regenera el SVG desde world-atlas (Natural Earth).

## Netlify Forms

El archivo netlify.toml define el directorio de publicación. Habilita la detección de formularios en Netlify antes del despliegue y configura las notificaciones de contacto a contacto@limadoorway.com en el panel del sitio. Confirma el registro de una solicitud de prueba en Forms después de publicar.

El formulario visible en src/app/sections/contact/contact.html hace un POST nativo a /gracias.html. La declaración oculta en src/index.html permite la detección durante el despliegue. Mantén los nombres de campo sincronizados, incluidos el nombre del formulario contacto y el señuelo empresa_web. El servidor local de Angular no almacena las solicitudes.

## Referencia visual

Se tomó el texto del index.html original y la estructura del documento de diseño. La maqueta lima-doorway.html no estaba disponible. La foto principal y gracias.html proceden del sitio original. Las dos ilustraciones adicionales y el mapa se pueden sustituir en public/assets. Los enlaces sociales y legales del original apuntaban a # y se muestran como texto hasta contar con las URL definitivas.

