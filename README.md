# 🚀 GitHub Trending AI Pipeline

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/JersonUCB/github-trending-ai-pipeline/ci.yml?branch=main&style=flat-square&logo=github&label=CI%20Pipeline)](https://github.com/JersonUCB/github-trending-ai-pipeline/actions)
[![Coverage](https://img.shields.io/badge/Coverage-97%25-brightgreen?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Crawlee](https://img.shields.io/badge/Crawlee-3.x-FF6B6B?style=flat-square)](https://crawlee.dev/)
[![Apify SDK](https://img.shields.io/badge/Apify_SDK-3.x-0284C7?style=flat-square)](https://docs.apify.com/sdk/js/)
[![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev/)
[![ESLint](https://img.shields.io/badge/Code_Style-ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white)](https://eslint.org/)

An enterprise-grade, progressive crawling actor built with **TypeScript**, **Crawlee**, and **Apify SDK**. It extracts, cleans, and structures GitHub Trending repositories into RAG-ready document chunks and metadata tailored for Vector Databases and AI Backends.

---

## 📌 Overview

Traditional web scrapers dump raw HTML or unformatted Markdown into datasets. **GitHub Trending AI Pipeline** solves this by bridging the gap between web data extraction and LLM ingestion. It automatically harvests trending repositories, strips non-semantic Markdown noise (badges, shields, tracking links), applies boundary-safe text chunking, and attaches rich metadata required by vector stores like Pinecone, Weaviate, or pgvector.

---

## ✨ Features

- 🚀 Progressive 3-stage Crawlee pipeline
- 🤖 AI-ready data preparation
- 🧹 Markdown cleaning & normalization
- ✂️ Boundary-safe text chunking
- 🏷️ Rich RAG metadata generation
- 💡 Pluggable AI summarization providers
- 🧪 97% unit test coverage with Vitest
- ⚙️ Automated CI/CD with GitHub Actions


## 🏗️ Architecture

The pipeline follows a decoupled progressive architecture, isolating the crawling stages from the AI preparation layer:

```mermaid
flowchart TD
   A["🌐 GitHub Trending<br/>(Stage 1)"] -->|"Extract top repos"| B["📦 Repository Page<br/>(Stage 2)"]
   B -->|"Extract metadata"| C["📄 README Page<br/>(Stage 3)"]
   
   subgraph AI_PREP["🤖 AI Data Preparation Layer"]
       C --> D["🧹 Markdown Cleaner"]
       D --> E["✂️ Boundary-Safe Chunker"]
       E --> F["🏷️ RAG Document Builder"]
       F --> G["💡 AI Summarizer"]
   end

   G --> H["💾 Apify Dataset"]
```

🔄 Pipeline Flow
	1.	Stage 1 — Trending Extractor: Parses github.com/trending, capturing rank, repository name, URL, stars today, and base metrics.
	2.	Stage 2 — Repository Enricher: Navigates into each repository detail page to extract topics, license information, and website links.
	3.	Stage 3 — README & AI Processing: Fetches raw README content, strips noise, chunks text keeping sentence integrity, calculates estimated tokens (~4 chars/token), and attaches RAG metadata (owner_repo_chunk_N).


## 🛠️ Project Structure

```text
github-trending-ai-pipeline/
├── .github/
│   ├── assets/         # README screenshots and visual artifacts
│   └── workflows/      # GitHub Actions CI/CD configuration
├── .actor/             # Apify Actor configuration
├── src/
│   ├── ai/             # AI preparation layer
│   ├── config/         # Constants & selectors
│   ├── models/         # Domain models
│   ├── parsers/        # HTML parsers
│   ├── types/          # Pipeline enums
│   ├── utils/          # Utilities
│   ├── main.ts
│   └── routes.ts
└── test/
```

## 📄 Example Output

```json
{
  "fullName": "owner/example-repo",
  "url": "https://github.com/owner/example-repo",
  "description": "An awesome AI project",
  "stars": 12500,
  "topics": ["ai", "rag", "typescript"],
  "aiData": {
    "cleanedMarkdown": "# Example Repo\nClean content without badges...",
    "summary": "[AI Mock Summary]: Example Repo - An awesome AI project...",
    "chunks": [
      {
        "id": "owner_example_repo_chunk_0",
        "content": "# Example Repo\nClean content without badges...",
        "metadata": {
          "repositoryFullName": "owner/example-repo",
          "sectionIndex": 0,
          "totalSections": 1,
          "estimatedTokens": 120,
          "characterCount": 480
        }
      }
    ]
  }
}
```


## 💻 Local Development

### Prerequisites

- Node.js **>= 20**
- npm **>= 9**

### Installation

```bash
git clone https://github.com/JersonUCB/github-trending-ai-pipeline.git
cd github-trending-ai-pipeline
npm install --legacy-peer-deps
```

### Run Locally

```bash
# Build TypeScript
npm run build

# Start the actor
npm start
```


## ☁️ Apify Deployment

This actor is pre-configured for deployment on **Apify Cloud**.

### Deploy via Apify CLI

```bash
# Log in to your Apify account
npx apify-cli login

# Push the Actor to Apify Cloud
npx apify-cli push
```

### 🖥️ Apify Console Execution

The screenshot below shows a successful execution of the actor in the Apify Console, including the crawling process, request handling, and pipeline logs.

![Apify Console Execution](.github/assets/apify-console.png)

### 📊 Generated Dataset

The generated dataset contains enriched GitHub repositories with structured metadata, cleaned Markdown, AI-generated summaries, and RAG-ready document chunks.

![Generated Apify Dataset](.github/assets/apify-dataset.png)


## 🧪 Testing

The project maintains high code quality through static analysis and comprehensive unit testing.

```bash
# Run ESLint
npm run lint

# Run Unit Tests
npm test

# Run Coverage Report
npm run test:coverage
```


⚙️ CI/CD
Continuous Integration is managed via GitHub Actions. Every push or pull request to main triggers automated linting, TypeScript compilation, and test execution with code coverage checks.


🔮 Future Improvements
⚬	[ ] Vector Store Exporters: Direct integration plugins for Pinecone, Qdrant, and Weaviate.
⚬	[ ] Live LLM Providers: Add native OpenAI/Anthropic SDK adapters alongside the existing provider interface.
⚬	[ ] Cron Scheduling: Pre-built Apify schedules for daily automated trends digests.