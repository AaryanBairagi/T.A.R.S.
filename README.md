# T.A.R.S. — Tenant Aware Retrieval System

> 🚧 **Under active development.** This is an early v0.1 prototype: features, structure and setup steps will change often. Not ready for production use.

T.A.R.S. is a SaaS platform for building no-code RAG (retrieval-augmented generation) assistants from your own documents. Upload PDFs from a ChatGPT-style chat box, or describe what you want by voice, and T.A.R.S. turns them into a private AI assistant that answers questions with page-level citations.

**Example:** an HR manager uploads the company's leave and travel policies. Employees then ask *"How many casual leaves do I get?"* and get an answer that cites the exact page.

## Why "Tenant Aware"

Every company (tenant) is isolated at the database level. Its files, vectors, cache and credits can never appear in another tenant's answers.

## Features (planned for v0.1)

- **Chat-first UI:** a monochrome, Claude-style interface with a **+** button to attach documents and a **mic** button for voice dictation
- **RAG shown as an artifact:** a panel beside the chat with the RAG card, chunk explorer and the chunks each answer used
- **Choose your pipeline, or let Auto decide:**
  - **Parsers:** Poppler, Docling (tables and layout), Tesseract OCR (scanned PDFs)
  - **Chunkers:** recursive, token, sentence, semantic, structure-aware, hierarchical
  - **Retrievers:** semantic, BM25, ensemble (RRF), multi-query / HyDE, auto-merging, cross-encoder rerank
- **Cited, streamed answers** with a grounding check against made-up answers
- **Agentic layer** that splits complex, multi-part questions across parallel workers
- **Semantic cache** that answers repeated questions instantly, at no cost
- **Credit-based usage:** every build and question costs credits, which you top up when you run low

## Current status

| Area | Status |
| --- | --- |
| Landing page, theme toggle, chat composer, voice dictation | ✅ Done |
| Sign up and login (Clerk) | ✅ Done |
| Neon Postgres, first tables, file upload to FastAPI | ✅ Done |
| Backend structure, LLM client, background worker, Docker, CI | ✅ Done |
| Tenant security and full database schema | 🔨 Next |
| File storage, parsing, chunking, retrieval and cited answers | ⏳ Planned |
| Workspace UI and RAG artifact panel | ⏳ Planned |
| Credits, agents, guard, cache and deployment | ⏳ Planned |

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Motion |
| Auth | Clerk |
| Backend | Python, FastAPI, ARQ background jobs |
| Database | Neon Postgres + pgvector |
| Cache and queues | Redis |
| File storage | Cloudinary |
| Parsing | libmagic, Poppler, Docling, Tesseract OCR, PyMuPDF |
| Chunking | LangChain text splitters, llmfuse-chunker |
| Retrieval | pgvector, BM25, LangChain retrievers, FlashRank |
| LLMs and agents | llmfuse (Groq + Gemini), Gemini embeddings, LangGraph |
| Observability | Langfuse |
| Deployment | Vercel (web), Render (API and worker) |

## Getting started

You need Node.js 22, Docker Desktop, and free accounts on Clerk, Neon, Groq and Google AI Studio (Gemini).

**1. Clone and add your keys**

```bash
git clone https://github.com/AaryanBairagi/T.A.R.S..git
cd T.A.R.S.
cp .env.example .env   # then fill it in; every key is explained in the file
```

Use a Neon **dev branch** for `DATABASE_URL`, not the main one.

**2. Start the backend** (Redis, the API and the worker)

```bash
docker compose up --build
```

**3. Start the frontend** in a second terminal

```bash
npm install
npm run dev
```

**4. Check that it works**

| Open or run | You should see |
| --- | --- |
| http://localhost:3000 | The landing page |
| http://localhost:3000/api/health | `{"status":"ok"}`, so Next.js reaches FastAPI |
| http://localhost:8000/docs | Every API endpoint |
| `curl -X POST localhost:8000/jobs/ping` | A `job_id`, and a `pong` line in the worker's log |

After changing worker code, restart it with `docker compose restart worker`. The API reloads by itself.

## Project structure

```
app/, components/, lib/    Next.js frontend
backend/
  app/                     FastAPI: main.py, schemas.py and routers/
  workers/                 ARQ worker: background jobs
  tars_core/               shared by both: settings, models, registry, LLM client
  migrations/              SQL files for Neon
tests/corpus/              PDFs everyone tests with
```

Next.js forwards `/api/*` to FastAPI, so the browser only ever talks to one address.

## Before you open a PR

```bash
npm run lint
cd backend && pip install -r requirements-dev.txt && ruff check .
```

GitHub Actions runs the same two checks on every PR.

## Team

Built as the PGCP-AI project at CDAC ACTS, Pune, by Aaryan Bairagi, Anand Karmarkar, Varad Burhade, Ved Walvekar and Vikramaditya Singh Chauhan.