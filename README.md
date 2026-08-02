# 🚀 GitHub Trending AI Pipeline

An automated Web Scraping & AI Data Pipeline built with **TypeScript**, **Crawlee**, and **Apify**. It ingests daily trending GitHub repositories, enriches them with markdown content and metadata, and prepares structured data for AI consumption (LLMs & Vector Databases).

## 🛠️ Architecture & Data Evolution

The project follows a modular **ETL (Extract, Transform, Load)** pipeline:

1. **Extraction (Staging):** Scrapes identity & popularity metrics from GitHub Trending (`TrendingRepository`).
2. **Enrichment (Target):** Navigates to individual repositories to extract READMEs and full metrics (`Repository`).
3. **AI Pipeline (Upcoming):** Processes extracted content for embeddings and semantic summary.

## 🗺️ Project Roadmap

- [x] **`feature/project-setup`**: Base architecture, TypeScript & Crawlee setup.
- [x] **`feature/trending-scraper`**: Basic identity scraper for GitHub Trending.
- [x] **`feature/repository-metadata`**: `TrendingRepository` DTO and metadata extraction (`stars`, `forks`, `language`).
- [x] **`feature/parser-refactor`**: Utility functions, clean architecture refactor & unit tests.
- [ ] **`feature/readme-enrichment`**: Detail navigation & markdown extraction.
- [ ] **`feature/ai-analysis`**: LLM summary generation & vector embedding preparation.
- [ ] **`feature/api`**: Exposing parsed data via REST API.

## 🧪 Running Tests & Local Execution

```bash
# Run the Actor locally
npm start

# Run unit tests
npm test
