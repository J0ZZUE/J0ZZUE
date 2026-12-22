# Cómo agregar futuros proyectos / Adding Future Projects

Este repositorio es **100% modular**: **`README.md` (English)**, **`README.es.md` (Español)**, el diagrama **Mermaid**, las **fichas de arquitectura desplegables**, los SVGs adaptativos (`telemetry`, `stack`, `divider`, `footer`) y las imágenes **Retina `2×`** (`banner`, `projects`, `social-preview`) se generan automáticamente desde [`data/projects.json`](../data/projects.json).

## Paso a paso (30 segundos)

1. Agrega una nueva entrada en **`data/projects.json`** (los campos `*Es` son opcionales pero recomendados para paridad bilingüe):
   ```json
   {
     "id": "mi-proyecto",
     "name": "Mi Proyecto",
     "visibility": "public",
     "status": "featured",
     "version": "v1.0.0",
     "repo": "J0ZZUE/mi-proyecto",
     "domain": "Backend / AI / Mobile",
     "domainEs": "Backend / IA / Móvil",
     "accentDark": "#38BDF8",
     "accentLight": "#0369A1",
     "metric": "SLO < 20 ms · 100% tests",
     "stack": ["TypeScript", "PostgreSQL", "Docker"],
     "summary": "Brief 1-2 line English description.",
     "summaryEs": "Descripción breve en español.",
     "challengeEn": "Core problem solved.",
     "architectureEn": "Key architectural choices.",
     "highlightsEn": ["Metric or security guarantee 1", "Metric 2"],
     "screenshotDark": "c:/ruta/local/dark.png",
     "screenshotLight": "c:/ruta/local/light.png"
   }
   ```

2. Regenera los textos, SVGs y PNGs Retina:
   ```bash
   npm run generate
   npm run render
   ```

3. Verifica que todo esté sincronizado:
   ```bash
   npm run check
   ```

4. Sube tus cambios:
   ```bash
   git add -A
   git commit -m "docs: add mi-proyecto to profile portfolio"
   git push origin main
   ```
