# Marcos Marín — Abogado Penalista

Web corporativa en React + TypeScript + Vite. Diseño responsive inspirado en la referencia facilitada.

## Requisitos
- Node.js 20.19+ (o versión compatible con Vite)
- npm

## Desarrollo
```bash
npm install
npm run dev
```

## Compilar para publicar
```bash
npm run build
npm run preview
```
La web compilada se genera en `dist/`. Puedes desplegar esa carpeta en Netlify, Vercel, Cloudflare Pages o cualquier hosting estático.

## Antes de publicar
1. En `src/main.tsx`, sustituye `CONTACTO@TUDOMINIO.COM` por el email profesional real. El formulario abrirá el programa de correo del visitante con el mensaje preparado.
2. Revisa los datos de colegiación y la denominación exacta de cada titulación. El contenido refleja la información facilitada; no se han añadido número de colegiado, teléfono, dirección ni datos de contacto no proporcionados.
3. La fotografía de portada está recortada de la captura de referencia proporcionada. Sustitúyela por el archivo fotográfico original de alta resolución si está disponible.

## Estructura
- `src/main.tsx`: contenido y componentes de la página.
- `src/styles.css`: diseño, tipografía y responsive.
- `public/assets/logo-marcos-marin.svg`: logotipo vectorial original del despacho.
- `public/assets/marcos-marin-portrait.jpg`: retrato utilizado en la web.
