# 🚀 GitHub Trending AI Pipeline

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/JersonUCB/github-trending-ai-pipeline/ci.yml?branch=main&style=flat-square&logo=github&label=CI%20Pipeline)](https://github.com/JersonUCB/github-trending-ai-pipeline/actions)
[![Coverage](https://img.shields.io/badge/Coverage-97%25-brightgreen?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Crawlee](https://img.shields.io/badge/Crawlee-3.x-FF6B6B?style=flat-square)](https://crawlee.dev/)
[![Apify SDK](https://img.shields.io/badge/Apify_SDK-3.x-0284C7?style=flat-square)](https://docs.apify.com/sdk/js/)
[![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/Code_Style-ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white)](https://eslint.org/)

An enterprise-ready, progressive crawling pipeline built with **TypeScript**, **Crawlee**, and the **Apify SDK** to extract, clean, and structure GitHub Trending repositories into RAG-ready document chunks for Vector Databases and AI Backends.

---

## 🏗️ Architecture & Pipeline Design


The pipeline follows a **3-stage decoupled progressive crawling architecture**, passing state safely between stages using Crawlee's `userData` context and label-based routing.


```mermaid
flowchart TD


   A["🌐 GitHub Trending<br/>TRENDING"]
   B["📦 Repository Page<br/>REPOSITORY"]
   C["📄 README<br/>README"]
   D["💾 Apify Dataset<br/>EnrichedRepository"]


   A -->|"Extract top repositories"| B
   B -->|"Extract topics<br/>license & website"| C
   C -->|"Extract README<br/>track metrics"| D
```
---

## 📊 Observability & Real-Time Metrics

Built with production readiness in mind, the pipeline incorporates structured logging per stage (`[TRENDING]`, `[REPOSITORY]`, `[README]`) and an in-memory `MetricsTracker` providing an execution summary upon completion:

```text
========================================
       PIPELINE EXECUTION SUMMARY
========================================
Discovered Repositories : 16
Processed Repositories  : 16
READMEs Extracted       : 16
Failed Operations       : 0
Average README Size     : 17.61 KB
Elapsed Time            : 4.84s
========================================

🛠️ Project Structure
src/
├── config/             # Centralized constants, limits, and CSS selectors
├── models/             # Strongly-typed domain interfaces (Trending, Repository, Enriched)
├── parsers/            # Pure, unit-tested HTML parsers (Cheerio)
├── types/              # Pipeline user data & label enums
├── utils/              # Metrics tracking & observability helpers
├── main.ts             # Actor entry point & CheerioCrawler setup
└── routes.ts           # Label-based request router


🚦 Getting Started
Prerequisites
⚬	Node.js >= 20.0.0
⚬	npm >= 9.0.0


Installation
git clone [https://github.com/tu-usuario/github-trending-ai-pipeline.git](https://github.com/tu-usuario/github-trending-ai-pipeline.git)
cd github-trending-ai-pipeline
npm install


Build & Execution
# Build TypeScript
npm run build

# Run Actor locally
npm start


🧪 Testing & Quality Assurance
All parser functions and utility modules are backed by unit tests written with Vitest.

# Run ESLint check
npm run lint

# Run Unit Test Suite
npm test



🛣️ Roadmap
⚬	[x] Sprint 1-5: Core progressive crawling engine (Trending ‭$\rightarrow$‬ Repository ‭$\rightarrow$‬ README).
⚬	[x] Sprint 6 (Phase A): Production Readiness (Observability, Metrics, Centralized Config, Robust Error Handling).
⚬	[ ] Sprint 7 (Phase B): AI Pipeline Integration (README Cleaning, Chunking & Summarization).
⚬	[ ] Sprint 8 (Phase C): GitHub Actions CI/CD, Badges, and Apify Console deployment.
