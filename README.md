# La Fábrica de Sueños — I.E. El Águila | PTAFI 3.0 (2024–2026)

Presentación narrativa interactiva estilo Prezi (canvas espacial 2D con paneo, zoom, vista panorámica y versión optimizada para dispositivos móviles) diseñada para directivos escolares, comunidad educativa y seguimiento del programa **PTAFI 3.0** en la **Institución Educativa El Águila** (Belalcázar, Caldas).

## Cobertura de la edición completa

- **46 diapositivas integradas** (Diapositivas 1 a 46, con los dos bloques de La Zainera unificados en la Diapositiva 37 y toponimia/nombres propios preservados).
- **31 paradas espaciales** organizadas en un mapa topográfico 2D (`8800 × 6200`) por 6 etapas, agrupando centros afines y roles de apoyo en **6 estaciones interactivas con pestañas** + **Mirador Ejecutivo** al final de la ruta.
- **14 videos en Google Drive** reproducibles directamente mediante reproductor embebido (`/preview`), modal tipo cine y enlace directo a Drive (optimizados también para vista móvil).
- **61 imágenes locales** servidas desde `public/slides/` con transiciones de entrada diferenciadas.
- **Mirador Ejecutivo (2024–2026)** con matriz de centros de interés, síntesis directiva, filtros por etapa o video y salto directo a cada diapositiva.

## Tecnologías

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Lucide React** para iconografía

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run build
npm run preview
```

## Despliegue gratuito desde GitHub en Vercel

1. Sube este repositorio a GitHub.
2. En [Vercel](https://vercel.com/), selecciona **Add New Project** e importa el repositorio.
3. Vercel detectará automáticamente Vite mediante `vercel.json` (`npm run build`, directorio de salida `dist`).
4. Haz clic en **Deploy** para publicar la presentación con HTTPS automático.
