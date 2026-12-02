# La Fábrica de Sueños — Presentación Espacial Estilo Prezi (I.E. El Águila)

Presentación interactiva con **lienzo espacial 2D estilo Prezi** (pan, zoom, vuelo cinemático entre paradas y mapa de constelaciones), desarrollada para la **Institución Educativa El Águila** (Belalcázar, Caldas) sobre el programa **PTAFI 3.0** y la estrategia **CRESE**.

> **Estado:** Parte 1 completada (16 diapositivas + Mirador Ejecutivo de Resultados y 7 videos embebidos de Google Drive).

## Características principales

- **Lienzo Espacial 2D Estilo Prezi (`PreziStage`):**
  - Vuelo animado con `translate3d` y `scale` a través de una ruta montañosa curva que conecta las **17 paradas** (Diapositivas 1–16 + Mirador Ejecutivo).
  - **Vista Panorama:** aléjate con un clic (`0` o `O`) para ver todo el mapa de etapas en pantalla, arrastra el fondo para explorar y usa la rueda del mouse para hacer zoom libre.
  - **Atajos para exponer en vivo:** `→` / `Espacio` (siguiente), `←` (anterior), `0` (Panorama), `F` (pantalla completa).
- **Islas Interactivas (cero diapositivas estáticas):**
  - Selector cultural interactivo (**70% Emberá Chamí / 30% Campesinos mestizos**), red interactiva de **7 sedes**, pilares **CRESE**, rueda de los **6 Centros de Interés** base y marcos fotográficos ampliables con visor *lightbox*.
- **Sala de Cine Google Drive (`<iframe>`):** Reproducción integrada de los 7 videos de Centros de Interés directamente sobre el lienzo o en modal de pantalla cine.
- **Mirador Ejecutivo de Resultados y Análisis:** Gráficos SVG interactivos de matrícula, cobertura en sedes y matriz CRESE, estructurado modularmente (`src/data/presentationPart1.ts`, `src/data/analyticsPart1.ts`, `src/data/spatialLayout.ts`) para sumar la **Parte 2** fácilmente.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run build
```

## Despliegue gratuito desde GitHub en Vercel

1. Sube esta carpeta a un repositorio en GitHub.
2. En [vercel.com](https://vercel.com), elige **Add New → Project** e importa el repositorio.
3. Vercel detectará Vite automáticamente (`npm run build`, carpeta `dist`, y `vercel.json`).
4. Haz clic en **Deploy**.
