<a id="top"></a>
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png" />
    <img alt="J0ZZUE — Ingeniero Full-Stack y de Sistemas" src="assets/banner-dark.png" width="100%" />
  </picture>

  <br />

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=Ingeniero%20Full-Stack%20y%20de%20Sistemas;Plataformas%20de%20IA%20%C2%B7%20RAG%20H%C3%ADbrido%20%C2%B7%20Streaming;Gateways%20Reactivos%20%C2%B7%20PostgreSQL%20FORCE%20RLS;AppSec%20Air-Gapped%20e%20Interfaces%20Editoriales" />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=0B6B7A&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=Ingeniero%20Full-Stack%20y%20de%20Sistemas;Plataformas%20de%20IA%20%C2%B7%20RAG%20H%C3%ADbrido%20%C2%B7%20Streaming;Gateways%20Reactivos%20%C2%B7%20PostgreSQL%20FORCE%20RLS;AppSec%20Air-Gapped%20e%20Interfaces%20Editoriales" />
    <img alt="Ingeniero Full-Stack y de Sistemas" src="https://readme-typing-svg.demolab.com?font=Fira+Code&amp;weight=600&amp;size=17&amp;pause=1400&amp;color=36C2D6&amp;center=true&amp;vCenter=true&amp;width=680&amp;height=34&amp;lines=Ingeniero%20Full-Stack%20y%20de%20Sistemas;Plataformas%20de%20IA%20%C2%B7%20RAG%20H%C3%ADbrido%20%C2%B7%20Streaming;Gateways%20Reactivos%20%C2%B7%20PostgreSQL%20FORCE%20RLS;AppSec%20Air-Gapped%20e%20Interfaces%20Editoriales" />
  </picture>

  <p><a href="README.md">English</a> · <strong>Español</strong></p>

  <p>
    <a href="https://github.com/J0ZZUE/J0ZZUE/actions/workflows/verify.yml"><img src="https://github.com/J0ZZUE/J0ZZUE/actions/workflows/verify.yml/badge.svg" alt="Profile CI" /></a>
    <img src="https://img.shields.io/badge/Systems-4%20Shipped-0B6B7A?style=flat-square" alt="Systems Shipped" />
    <img src="https://img.shields.io/badge/Focus-AI%20%C2%B7%20APIs%20%C2%B7%20AppSec-4338CA?style=flat-square" alt="Focus Areas" />
    <img src="https://img.shields.io/badge/Standard-Zero--Trust%20%C2%B7%20WCAG%20AA-157A46?style=flat-square" alt="Engineering Standards" />
  </p>

  <p>
    <a href="#sobre-mí"><strong>Sobre mí</strong></a> ·
    <a href="#ecosistema-de-ingeniería"><strong>Ecosistema</strong></a> ·
    <a href="#sistemas-destacados"><strong>Proyectos</strong></a> ·
    <a href="#stack--craft"><strong>Stack</strong></a> ·
    <a href="#analítica-y-actividad"><strong>Analítica</strong></a> ·
    <a href="#principios-de-ingeniería"><strong>Principios</strong></a> ·
    <a href="docs/ADDING-PROJECTS.md"><strong>Agregar proyectos</strong></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/divider-light.svg" />
  <img alt="" src="assets/divider-dark.svg" width="100%" />
</picture>

## Sobre mí

Diseño y construyo software de extremo a extremo donde el rigor de backend y el cuidado visual tienen el mismo peso. Mi trabajo se enfoca en arquitecturas multi-tenant, pipelines de IA verificables, herramientas AppSec aisladas e interfaces web limpias y duraderas.

> [!TIP]
> **Enfoque distintivo:** combinar rigor de arquitectura, seguridad por diseño y evidencia real con interfaces sobrias, rápidas y accesibles — pensadas para personas, no solo para compilar.

<table>
  <tr>
    <th width="50%" align="left">Qué construyo</th>
    <th width="50%" align="left">En qué estoy trabajando ahora</th>
  </tr>
  <tr>
    <td valign="top">
      <ul>
        <li><strong>Backends multi-tenant</strong> con aislamiento RLS estricto, rate limiting atómico y auditoría completa.</li>
        <li><strong>Pipelines de IA verificables</strong> con RAG híbrido (<code>HNSW + RRF</code>), Ollama local y cancelación SSE cooperativa.</li>
        <li><strong>Herramientas AppSec aisladas</strong> con SBOM SPDX, SAST, secretos redactados y reportes PDF.</li>
        <li><strong>Interfaces editoriales local-first</strong> con temas claro/oscuro adaptativos, WCAG 2.1 AA y PWAs offline.</li>
      </ul>
    </td>
    <td valign="top">
      <ul>
        <li>Diseñando <strong>arquitecturas empresariales por dominio</strong> con aislamiento multi-tenant estricto y auditoría completa.</li>
        <li>Profundizando en <strong>evaluación automatizada de RAG</strong>, observabilidad con Prometheus y cancelación cooperativa en streaming.</li>
        <li>Documentando <strong>topologías de referencia IaC</strong> reproducibles y flujos de contenedores endurecidos.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Ecosistema de ingeniería

```mermaid
flowchart LR
  subgraph SYS["Sistemas en Produccion"]
    aether["Aether (Plataforma de IA y RAG Híbrido)"]
    apiforge["APIForge (API Gateway y Gobernanza)"]
    devvault["DevVault (AppSec e Inteligencia de Repositorios)"]
    folio["Folio (Estudio Documental Local-First)"]
  end
  subgraph CORE["Pilares Compartidos"]
    sec["Zero-Trust y Aislamiento"]
    data["PostgreSQL & Valkey 8"]
    ui["UI Editorial WCAG 2.1 AA"]
    ops["CI/CD y SBOM Automatizado"]
  end
  aether --> sec
  apiforge --> data
  devvault --> ui
  folio --> ops
  sec --> ops
  data --> ops
  ui --> ops
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/telemetry-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/telemetry-light.svg" />
    <img alt="Engineering Telemetry Snapshot" src="assets/telemetry-dark.svg" width="100%" />
  </picture>
</p>

---

## Sistemas destacados

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/projects-light.png" />
    <img alt="Featured Systems Gallery" src="assets/projects-dark.png" width="100%" />
  </picture>
</p>

| Sistema | Dominio | Release | Destacado | Estado |
| :--- | :--- | :---: | :--- | :---: |
| [**Aether**](https://github.com/J0ZZUE/aether) | Plataforma de IA y RAG Híbrido | [`v0.2.0`](https://github.com/J0ZZUE/aether/releases/tag/v0.2.0) | Cancelación SSE 15.4 ms · p95 5.6 ms | [![CI](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml) |
| [**APIForge**](https://github.com/J0ZZUE/apiforge) | API Gateway y Gobernanza | [`v1.0.0`](https://github.com/J0ZZUE/apiforge/releases/tag/v1.0.0) | 8.4 ms p95 · PG18 FORCE RLS | [![CI](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml) |
| [**DevVault**](https://github.com/J0ZZUE/devvault) | AppSec e Inteligencia de Repositorios | [`v1.0.0`](https://github.com/J0ZZUE/devvault/releases/tag/v1.0.0) | 4 analizadores air-gapped SHA-256 | [![CI](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml) |
| **Folio** | Estudio Documental Local-First | `v1.0.0` | 20+ formatos · PWA 100% cliente | `Private · Proprietary` |

### Fichas de arquitectura (desplegables)

<details>
<summary><strong>Aether `v0.2.0`</strong> — Plataforma de IA y RAG Híbrido</summary>

<br />

- **Problema:** Operar IA en producción suele fragmentarse entre interfaces aisladas, claves expuestas, respuestas sin fuentes y agentes con permisos excesivos.
- **Arquitectura:** Monolito modular FastAPI + worker ARQ, PostgreSQL 16 con pgvector HNSW + RRF (k=60), cancelación Pub/Sub en Valkey 8 e interfaz React 19 con Run Trace Inspector.

- Cancelación cooperativa de streaming en 15.4 ms (SLO < 500 ms)
- Bóveda AES-256-GCM, bloqueo SSRF post-DNS e ingesta anti-zip-bomb
- 22/22 tests backend, mypy --strict y métricas Prometheus

**Enlaces:** [Repository](https://github.com/J0ZZUE/aether) · [Release `v0.2.0`](https://github.com/J0ZZUE/aether/releases/tag/v0.2.0) · [Actions CI](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/aether/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>APIForge `v1.0.0`</strong> — API Gateway y Gobernanza</summary>

<br />

- **Problema:** Gestionar APIs multi-tenant exige separar el tráfico de datos de la gobernanza sin fugas entre organizaciones ni secretos en logs.
- **Arquitectura:** Gateway reactivo sobre Netty + control-api en Spring Boot 4.2 + telemetry-worker sobre Valkey Streams, respaldados por PostgreSQL 18 FORCE RLS.

- Rate limits atómicos en Lua y revocación de claves vía Pub/Sub (< 2 s)
- SecretRedactor obligatorio, protección Anti-SSRF y errores RFC 9457
- 5/5 módulos Maven en verde + 7/7 tests Vitest + IaC k6/K8s/Terraform

**Enlaces:** [Repository](https://github.com/J0ZZUE/apiforge) · [Release `v1.0.0`](https://github.com/J0ZZUE/apiforge/releases/tag/v1.0.0) · [Actions CI](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/apiforge/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>DevVault `v1.0.0`</strong> — AppSec e Inteligencia de Repositorios</summary>

<br />

- **Problema:** Auditar código fuente sin riesgo requiere aislamiento estricto de red y archivos, versiones fijadas y cero exposición de secretos.
- **Arquitectura:** NestJS 12 + Prisma 7 + BullMQ orquestando 4 contenedores Docker fijados por SHA-256 (Syft, Semgrep CE, Betterleaks, OSV-Scanner) con --network=none y --read-only.

- Probado en repos públicos reales (express, flask, gin y bloqueo symlink en zod)
- Generador PDF 1.4 editorial sin dependencias y CSV protegido contra fórmulas
- 31/31 pruebas piloto/unitarias y 5/5 suites E2E verificadas

**Enlaces:** [Repository](https://github.com/J0ZZUE/devvault) · [Release `v1.0.0`](https://github.com/J0ZZUE/devvault/releases/tag/v1.0.0) · [Actions CI](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/devvault/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>Folio `v1.0.0`</strong> — Estudio Documental Local-First</summary>

<br />

- **Problema:** La mayoría de herramientas PDF online imponen límites de peso, marcas de agua, anuncios y suben documentos privados a servidores externos.
- **Arquitectura:** Motor 100% en navegador con OPFS, Web Workers, pdf-lib, pdfjs-dist, OCR Tesseract y code splitting en Vite 8 como PWA offline.

- Conversión bidireccional Office/Web/Datos preservando tablas editables
- 12 temas semánticos claro/oscuro y mesa de luz controlada por teclado
- Oxlint 0 warnings, TypeScript 7 limpio y 53/53 tests Vitest

**Disponibilidad:** `Private · Proprietary` — Código cerrado, todos los derechos reservados.

</details>

---

## Stack & Craft

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=ts,py,java,react,vite,tailwind,fastapi,spring,nestjs&amp;theme=dark&amp;perline=9" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=ts,py,java,react,vite,tailwind,fastapi,spring,nestjs&amp;theme=light&amp;perline=9" />
    <img alt="Core Languages &amp; Frameworks" src="https://skillicons.dev/icons?i=ts,py,java,react,vite,tailwind,fastapi,spring,nestjs&amp;theme=dark&amp;perline=9" />
  </picture>
  <br />
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=postgres,redis,prisma,docker,githubactions,prometheus,grafana,linux,git&amp;theme=dark&amp;perline=9" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=postgres,redis,prisma,docker,githubactions,prometheus,grafana,linux,git&amp;theme=light&amp;perline=9" />
    <img alt="Data, Security &amp; Infrastructure" src="https://skillicons.dev/icons?i=postgres,redis,prisma,docker,githubactions,prometheus,grafana,linux,git&amp;theme=dark&amp;perline=9" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack & Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

<details>
<summary><strong>Ver matriz completa de tecnologías (Shields.io)</strong></summary>

<br />

| Categoría | Tecnologías principales |
| :--- | :--- |
| **Lenguajes** | <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&amp;logo=python&amp;logoColor=white" alt="Python" /> <img src="https://img.shields.io/badge/Java%2025-007396?style=flat-square&amp;logo=openjdk&amp;logoColor=white" alt="Java 25" /> <img src="https://img.shields.io/badge/SQL-336791?style=flat-square&amp;logo=postgresql&amp;logoColor=white" alt="SQL" /> |
| **Backend y Datos** | <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&amp;logo=fastapi&amp;logoColor=white" alt="FastAPI" /> <img src="https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat-square&amp;logo=springboot&amp;logoColor=white" alt="Spring Boot" /> <img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&amp;logo=nestjs&amp;logoColor=white" alt="NestJS" /> <img src="https://img.shields.io/badge/PostgreSQL-336791?style=flat-square&amp;logo=postgresql&amp;logoColor=white" alt="PostgreSQL" /> <img src="https://img.shields.io/badge/Valkey%208-38BDF8?style=flat-square&amp;logo=redis&amp;logoColor=white" alt="Valkey 8" /> <img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&amp;logo=prisma&amp;logoColor=white" alt="Prisma" /> |
| **Frontend y Diseño** | <img src="https://img.shields.io/badge/React%2019-2563EB?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React 19" /> <img src="https://img.shields.io/badge/Vite%208-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 8" /> <img src="https://img.shields.io/badge/Tailwind%20CSS-0EA5E9?style=flat-square&amp;logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS" /> <img src="https://img.shields.io/badge/Vitest-15803D?style=flat-square&amp;logo=vitest&amp;logoColor=white" alt="Vitest" /> <img src="https://img.shields.io/badge/PWA%20%2F%20OPFS-6D28D9?style=flat-square&amp;logo=pwa&amp;logoColor=white" alt="PWA / OPFS" /> |
| **Seguridad y DevOps** | <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&amp;logo=docker&amp;logoColor=white" alt="Docker" /> <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&amp;logo=githubactions&amp;logoColor=white" alt="GitHub Actions" /> <img src="https://img.shields.io/badge/Trivy%20SBOM-1904DA?style=flat-square&amp;logo=aqua&amp;logoColor=white" alt="Trivy SBOM" /> <img src="https://img.shields.io/badge/Prometheus-E6522C?style=flat-square&amp;logo=prometheus&amp;logoColor=white" alt="Prometheus" /> <img src="https://img.shields.io/badge/Grafana-F46800?style=flat-square&amp;logo=grafana&amp;logoColor=white" alt="Grafana" /> |

</details>

---

## Analítica y actividad

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=J0ZZUE&amp;theme=tokyonight" />
    <source media="(prefers-color-scheme: light)" srcset="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=J0ZZUE&amp;theme=default" />
    <img alt="J0ZZUE Profile Summary" src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=J0ZZUE&amp;theme=tokyonight" width="100%" />
  </picture>
</p>

<table align="center" width="100%">
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=J0ZZUE&amp;show_icons=true&amp;hide_border=false&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;icon_color=3DD68C&amp;text_color=CBD5E1&amp;border_radius=12" />
        <source media="(prefers-color-scheme: light)" srcset="https://github-readme-stats.vercel.app/api?username=J0ZZUE&amp;show_icons=true&amp;hide_border=false&amp;bg_color=F9F8F4&amp;border_color=DDDCD4&amp;title_color=0B6B7A&amp;icon_color=157A46&amp;text_color=334155&amp;border_radius=12" />
        <img alt="J0ZZUE GitHub Stats" src="https://github-readme-stats.vercel.app/api?username=J0ZZUE&amp;show_icons=true&amp;hide_border=false&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;icon_color=3DD68C&amp;text_color=CBD5E1&amp;border_radius=12" width="100%" />
      </picture>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com/?user=J0ZZUE&amp;background=090C12&amp;border=222A38&amp;stroke=222A38&amp;ring=36C2D6&amp;fire=3DD68C&amp;currStreakLabel=36C2D6&amp;currStreakNum=F8FAFC&amp;sideNums=F8FAFC&amp;sideLabels=8E9AAF&amp;dates=8E9AAF&amp;border_radius=12" />
        <source media="(prefers-color-scheme: light)" srcset="https://streak-stats.demolab.com/?user=J0ZZUE&amp;background=F9F8F4&amp;border=DDDCD4&amp;stroke=DDDCD4&amp;ring=0B6B7A&amp;fire=157A46&amp;currStreakLabel=0B6B7A&amp;currStreakNum=14171A&amp;sideNums=14171A&amp;sideLabels=5B6472&amp;dates=5B6472&amp;border_radius=12" />
        <img alt="J0ZZUE Streak Stats" src="https://streak-stats.demolab.com/?user=J0ZZUE&amp;background=090C12&amp;border=222A38&amp;stroke=222A38&amp;ring=36C2D6&amp;fire=3DD68C&amp;currStreakLabel=36C2D6&amp;currStreakNum=F8FAFC&amp;sideNums=F8FAFC&amp;sideLabels=8E9AAF&amp;dates=8E9AAF&amp;border_radius=12" width="100%" />
      </picture>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api/top-langs/?username=J0ZZUE&amp;layout=compact&amp;langs_count=8&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;text_color=CBD5E1&amp;border_radius=12" />
        <source media="(prefers-color-scheme: light)" srcset="https://github-readme-stats.vercel.app/api/top-langs/?username=J0ZZUE&amp;layout=compact&amp;langs_count=8&amp;bg_color=F9F8F4&amp;border_color=DDDCD4&amp;title_color=0B6B7A&amp;text_color=334155&amp;border_radius=12" />
        <img alt="J0ZZUE Top Languages" src="https://github-readme-stats.vercel.app/api/top-langs/?username=J0ZZUE&amp;layout=compact&amp;langs_count=8&amp;bg_color=090C12&amp;border_color=222A38&amp;title_color=36C2D6&amp;text_color=CBD5E1&amp;border_radius=12" width="100%" />
      </picture>
    </td>
    <td width="50%" align="center">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=J0ZZUE&amp;theme=tokyonight&amp;utcOffset=-6" />
        <source media="(prefers-color-scheme: light)" srcset="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=J0ZZUE&amp;theme=default&amp;utcOffset=-6" />
        <img alt="J0ZZUE Productive Time" src="https://github-profile-summary-cards.vercel.app/api/cards/productive-time?username=J0ZZUE&amp;theme=tokyonight&amp;utcOffset=-6" width="100%" />
      </picture>
    </td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/J0ZZUE/J0ZZUE/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/J0ZZUE/J0ZZUE/output/github-snake.svg" />
    <img alt="Contribution Snake Animation" src="https://raw.githubusercontent.com/J0ZZUE/J0ZZUE/output/github-snake-dark.svg" width="100%" />
  </picture>
</p>

---

## Principios de ingeniería

<table>
  <tr>
    <td width="50%">
      <strong>Seguridad por diseño</strong><br />
      <sub>Aislamiento multi-tenant, redacción de secretos, protección Anti-SSRF, workers Docker <em>air-gapped</em> y permisos <code>default-deny</code> desde la arquitectura.</sub>
    </td>
    <td width="50%">
      <strong>Operación reproducible</strong><br />
      <sub>Entornos contenedorizados, CI/CD automatizado en GitHub Actions, escaneo de dependencias y releases versionados en cada sistema.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Evidencia verificable</strong><br />
      <sub>Benchmarks reales, tipado estricto, pruebas automatizadas y documentación operativa honesta.</sub>
    </td>
    <td width="50%">
      <strong>Acabado editorial</strong><br />
      <sub>Sistemas de diseño claro/oscuro con intención, accesibilidad (<strong>WCAG 2.1 AA</strong>) e interfaces limpias sin ruido visual.</sub>
    </td>
  </tr>
</table>

<br />

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg" />
    <img alt="J0ZZUE Footer" src="assets/footer-dark.svg" width="100%" />
  </picture>
  <br />
  <sub><a href="#top">↑ Volver arriba</a> · Para agregar futuros proyectos: <a href="data/projects.json"><code>data/projects.json</code></a> → <code>npm run generate &amp;&amp; npm run render</code></sub>
</div>
