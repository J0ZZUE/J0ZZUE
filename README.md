<a id="top"></a>
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png" />
    <img alt="J0ZZUE — Full-Stack & Systems Engineer" src="assets/banner-dark.png" width="100%" />
  </picture>

  <br />

  <p><strong>English</strong> · <a href="README.es.md">Español</a></p>

  <p>
    <a href="https://github.com/J0ZZUE/J0ZZUE/actions/workflows/verify.yml"><img src="https://github.com/J0ZZUE/J0ZZUE/actions/workflows/verify.yml/badge.svg" alt="Profile CI" /></a>
    <img src="https://img.shields.io/badge/Systems-4%20Shipped-0B6B7A?style=flat-square" alt="Systems Shipped" />
    <img src="https://img.shields.io/badge/Focus-AI%20%C2%B7%20APIs%20%C2%B7%20AppSec-4338CA?style=flat-square" alt="Focus Areas" />
    <img src="https://img.shields.io/badge/Standard-Zero--Trust%20%C2%B7%20WCAG%20AA-157A46?style=flat-square" alt="Engineering Standards" />
  </p>

  <p>
    <a href="#about"><strong>About</strong></a> ·
    <a href="#engineering-ecosystem"><strong>Ecosystem</strong></a> ·
    <a href="#featured-systems"><strong>Featured Systems</strong></a> ·
    <a href="#stack--craft"><strong>Stack</strong></a> ·
    <a href="#engineering-principles"><strong>Principles</strong></a> ·
    <a href="docs/ADDING-PROJECTS.md"><strong>Add Projects</strong></a>
  </p>
</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/divider-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="assets/divider-light.svg" />
  <img alt="" src="assets/divider-dark.svg" width="100%" />
</picture>

## About

I design and ship end-to-end software where backend rigor and interface craft carry equal weight. My work centers on multi-tenant architectures, verifiable AI pipelines, air-gapped security tooling, and calm, high-contrast web experiences built to last.

> [!TIP]
> **Core philosophy:** pairing backend rigor, security-by-design, and verifiable evidence with calm, fast, accessible interfaces crafted for humans — not just to compile.

### Currently Building & Exploring

- Building **domain-focused enterprise architectures** with strict multi-tenant isolation and full auditability.
- Deepening **automated RAG evaluation**, Prometheus observability, and cooperative streaming cancellation.
- Documenting reproducible **cloud IaC reference topologies** and hardened container workflows.

---

## Engineering Ecosystem

```mermaid
flowchart LR
  subgraph SYS["Shipped Systems"]
    aether["Aether (AI Platform & Hybrid RAG)"]
    apiforge["APIForge (API Gateway & Governance)"]
    devvault["DevVault (AppSec & Repository Intelligence)"]
    folio["Folio (Local-First Document Studio)"]
  end
  subgraph CORE["Shared Foundations"]
    sec["Zero-Trust & Isolation"]
    data["PostgreSQL & Valkey 8"]
    ui["Editorial WCAG 2.1 AA UI"]
    ops["Automated CI & SBOM"]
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

## Featured Systems

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/projects-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/projects-light.png" />
    <img alt="Featured Systems Gallery" src="assets/projects-dark.png" width="100%" />
  </picture>
</p>

| System | Domain | Release | Highlight | Status |
| :--- | :--- | :---: | :--- | :---: |
| [**Aether**](https://github.com/J0ZZUE/aether) | AI Platform & Hybrid RAG | [`v0.2.0`](https://github.com/J0ZZUE/aether/releases/tag/v0.2.0) | 15.4 ms SSE cancel · p95 5.6 ms | [![CI](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml) |
| [**APIForge**](https://github.com/J0ZZUE/apiforge) | API Gateway & Governance | [`v1.0.0`](https://github.com/J0ZZUE/apiforge/releases/tag/v1.0.0) | 8.4 ms p95 · PG18 FORCE RLS | [![CI](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml) |
| [**DevVault**](https://github.com/J0ZZUE/devvault) | AppSec & Repository Intelligence | [`v1.0.0`](https://github.com/J0ZZUE/devvault/releases/tag/v1.0.0) | 4 SHA-256 air-gapped analyzers | [![CI](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml/badge.svg)](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml) |
| **Folio** | Local-First Document Studio | `v1.0.0` | 20+ formats · 100% client-side PWA | `Private · Proprietary` |

### Architecture Deep-Dives

<details>
<summary><strong>Aether `v0.2.0`</strong> — AI Platform & Hybrid RAG</summary>

<br />

- **Challenge:** Running production AI often splits across disconnected UIs, leaked API keys, unsourced answers, and over-privileged agents.
- **Architecture:** Modular FastAPI monolith + ARQ worker, PostgreSQL 16 with pgvector HNSW + RRF (k=60), Valkey 8 Pub/Sub cancellation, and React 19 UI with Run Trace Inspector.

- 15.4 ms cooperative stream cancellation (SLO < 500 ms)
- AES-256-GCM KeyVault, post-DNS SSRF blocking & anti-zip-bomb ingestion
- 22/22 backend tests, mypy --strict & Prometheus /metrics

**Links:** [Repository](https://github.com/J0ZZUE/aether) · [Release `v0.2.0`](https://github.com/J0ZZUE/aether/releases/tag/v0.2.0) · [Actions CI](https://github.com/J0ZZUE/aether/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/aether/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>APIForge `v1.0.0`</strong> — API Gateway & Governance</summary>

<br />

- **Challenge:** Managing multi-tenant APIs reliably requires separating high-throughput data traffic from governance without risking cross-tenant leaks or exposed secrets.
- **Architecture:** Reactive Netty gateway + Spring Boot 4.2 control-api + Valkey Streams telemetry-worker, backed by PostgreSQL 18 FORCE RLS and NOBYPASSRLS runtime roles.

- Atomic Sliding Window Lua rate limits & < 2 s Pub/Sub key revocation
- Mandatory SecretRedactor, Anti-SSRF upstream guard & RFC 9457 errors
- 5/5 Maven modules green + 7/7 Vitest UI tests + k6/K8s/Terraform IaC

**Links:** [Repository](https://github.com/J0ZZUE/apiforge) · [Release `v1.0.0`](https://github.com/J0ZZUE/apiforge/releases/tag/v1.0.0) · [Actions CI](https://github.com/J0ZZUE/apiforge/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/apiforge/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>DevVault `v1.0.0`</strong> — AppSec & Repository Intelligence</summary>

<br />

- **Challenge:** Auditing untrusted source code safely requires strict network/filesystem isolation, reproducible scanner versions, and zero raw secret exposure.
- **Architecture:** NestJS 12 + Prisma 7 + BullMQ orchestrating 4 digest-pinned Docker containers (Syft, Semgrep CE, Betterleaks, OSV-Scanner) with --network=none and --read-only.

- Benchmarked against real GitHub repos (express, flask, gin & symlink block on zod)
- Zero-dependency editorial PDF 1.4 generator & formula-safe CSV exports
- 31/31 pilot + unit tests & 5/5 live E2E suites verified

**Links:** [Repository](https://github.com/J0ZZUE/devvault) · [Release `v1.0.0`](https://github.com/J0ZZUE/devvault/releases/tag/v1.0.0) · [Actions CI](https://github.com/J0ZZUE/devvault/actions/workflows/ci.yml) · [Security](https://github.com/J0ZZUE/devvault/blob/main/SECURITY.md)

</details>

<details>
<summary><strong>Folio `v1.0.0`</strong> — Local-First Document Studio</summary>

<br />

- **Challenge:** Most online PDF utilities impose artificial size caps, watermarks, ads, and require uploading private documents to third-party clouds.
- **Architecture:** 100% browser-native engine combining OPFS storage, Web Workers, pdf-lib, pdfjs-dist, Tesseract OCR, and Vite 8 automatic code splitting as an offline PWA.

- Bidirectional Office/Web/Data conversion with real editable tables
- 12 adaptive semantic light/dark themes & keyboard-driven light table
- Oxlint 0 warnings, TypeScript 7 clean & 53/53 Vitest unit tests

**Availability:** `Private · Proprietary` — Closed-source, all rights reserved.

</details>

---

## Stack & Craft

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg" />
    <img alt="Engineering Stack & Capabilities" src="assets/stack-dark.svg" width="100%" />
  </picture>
</p>

| Category | Core Technologies |
| :--- | :--- |
| **Languages** | <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&amp;logo=python&amp;logoColor=white" alt="Python" /> <img src="https://img.shields.io/badge/Java%2025-007396?style=flat-square&amp;logo=openjdk&amp;logoColor=white" alt="Java 25" /> <img src="https://img.shields.io/badge/SQL-336791?style=flat-square&amp;logo=postgresql&amp;logoColor=white" alt="SQL" /> |
| **Backend & Data** | <img src="https://img.shields.io/badge/FastAPI-009688?style=flat-square&amp;logo=fastapi&amp;logoColor=white" alt="FastAPI" /> <img src="https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat-square&amp;logo=springboot&amp;logoColor=white" alt="Spring Boot" /> <img src="https://img.shields.io/badge/NestJS-E0234E?style=flat-square&amp;logo=nestjs&amp;logoColor=white" alt="NestJS" /> <img src="https://img.shields.io/badge/PostgreSQL-336791?style=flat-square&amp;logo=postgresql&amp;logoColor=white" alt="PostgreSQL" /> <img src="https://img.shields.io/badge/Valkey%208-38BDF8?style=flat-square&amp;logo=redis&amp;logoColor=white" alt="Valkey 8" /> <img src="https://img.shields.io/badge/Prisma-2D3748?style=flat-square&amp;logo=prisma&amp;logoColor=white" alt="Prisma" /> |
| **Frontend & Design** | <img src="https://img.shields.io/badge/React%2019-2563EB?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React 19" /> <img src="https://img.shields.io/badge/Vite%208-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" alt="Vite 8" /> <img src="https://img.shields.io/badge/Tailwind%20CSS-0EA5E9?style=flat-square&amp;logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS" /> <img src="https://img.shields.io/badge/Vitest-15803D?style=flat-square&amp;logo=vitest&amp;logoColor=white" alt="Vitest" /> <img src="https://img.shields.io/badge/PWA%20%2F%20OPFS-6D28D9?style=flat-square&amp;logo=pwa&amp;logoColor=white" alt="PWA / OPFS" /> |
| **Security & DevOps** | <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&amp;logo=docker&amp;logoColor=white" alt="Docker" /> <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&amp;logo=githubactions&amp;logoColor=white" alt="GitHub Actions" /> <img src="https://img.shields.io/badge/Trivy%20SBOM-1904DA?style=flat-square&amp;logo=aqua&amp;logoColor=white" alt="Trivy SBOM" /> <img src="https://img.shields.io/badge/Prometheus-E6522C?style=flat-square&amp;logo=prometheus&amp;logoColor=white" alt="Prometheus" /> <img src="https://img.shields.io/badge/Grafana-F46800?style=flat-square&amp;logo=grafana&amp;logoColor=white" alt="Grafana" /> |

---

## Engineering Principles

<table>
  <tr>
    <td width="50%">
      <strong>Security by Design</strong><br />
      <sub>Tenant isolation, secret redaction, anti-SSRF guards, air-gapped Docker workers, and <code>default-deny</code> permissions baked into the core architecture.</sub>
    </td>
    <td width="50%">
      <strong>Reproducible Operations</strong><br />
      <sub>Containerized local stacks, automated GitHub Actions CI, dependency scanning, and versioned releases across every system.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Verifiable Evidence</strong><br />
      <sub>Real benchmarks, strict static typing, automated test suites, and transparent operational documentation — never vaporware.</sub>
    </td>
    <td width="50%">
      <strong>Editorial Craft</strong><br />
      <sub>Intentional light/dark design systems, accessibility (<strong>WCAG 2.1 AA</strong>), and calm, high-contrast interfaces free of visual noise.</sub>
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
  <sub><a href="#top">↑ Back to top</a> · To add a future project: <a href="data/projects.json"><code>data/projects.json</code></a> → <code>npm run generate &amp;&amp; npm run render</code></sub>
</div>
