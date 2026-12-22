# Cómo agregar futuros proyectos / Adding Future Projects

Este repositorio es **100% modular y sin dependencias externas**: los gráficos SVG adaptativos (`dark`/`light`) y el `README.md` se generan automáticamente desde [`data/projects.json`](../data/projects.json).

## Paso a paso (30 segundos)

1. Abre **`data/projects.json`** y agrega una nueva entrada en el arreglo `"projects"`:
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
     "metric": "SLO < 20 ms · 100% test",
     "stack": ["TypeScript", "PostgreSQL", "Docker"],
     "summary": "Descripción breve en 1-2 líneas explicando qué problema resuelve."
   }
   ```
   - Usa `"visibility": "private"` y `"repo": null` para proyectos propietarios o privados (no se generarán enlaces rotos ni badges de CI).
   - Cambia `"status"` a `"archived"` si algún día quieres ocultarlo del grid principal sin borrarlo del catálogo.

2. Regenera los SVGs y el `README.md`:
   ```bash
   npm run generate
   ```

3. Verifica que todo esté sincronizado (misma verificación que corre en GitHub Actions):
   ```bash
   npm run check
   ```

4. Sube tus cambios:
   ```bash
   git add -A
   git commit -m "docs: add mi-proyecto to profile portfolio"
   git push origin main
   ```

El grid de proyectos (`assets/projects-dark.svg` y `assets/projects-light.svg`), el contador del banner (`N Shipped Systems`) y la tabla del directorio se expanden **automáticamente** con cada nuevo proyecto.
