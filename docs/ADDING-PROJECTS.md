# Cómo agregar futuros proyectos / Adding Future Projects

Este repositorio es **100% modular**: el `README.md`, los SVGs adaptativos y las imágenes **Retina `2×`** (`banner`, `projects`, `social-preview`) se generan automáticamente desde [`data/projects.json`](../data/projects.json).

## Paso a paso (30 segundos)

1. Agrega una nueva entrada en **`data/projects.json`**:
   ```json
   {
     "id": "mi-proyecto",
     "name": "Mi Proyecto",
     "visibility": "public",
     "status": "featured",
     "version": "v1.0.0",
     "repo": "J0ZZUE/mi-proyecto",
     "domain": "Backend / AI / Mobile",
     "accentDark": "#38BDF8",
     "accentLight": "#0369A1",
     "metric": "SLO < 20 ms · 100% tests",
     "stack": ["TypeScript", "PostgreSQL", "Docker"],
     "summary": "Descripción breve en 1-2 líneas explicando qué problema resuelve.",
     "screenshotDark": "c:/ruta/local/dark.png",
     "screenshotLight": "c:/ruta/local/light.png"
   }
   ```
   - `screenshotDark` y `screenshotLight` son **opcionales**: si los omites, la tarjeta muestra un encabezado geométrico elegante con el color de acento del proyecto.
   - Usa `"visibility": "private"` y `"repo": null` para proyectos propietarios o privados.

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
