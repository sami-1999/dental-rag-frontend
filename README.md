# Dental RAG: frontend

Next.js (App Router, TypeScript, Tailwind) UI for a RAG demo: upload clinic documents, then ask questions and get answers with `[n]` citations, sources and retrieval details.

The API lives in the backend repo: [dental-rag-backend](https://github.com/sami-1999/dental-rag-backend). Start it first (see its README).

```bash
cp .env.example .env.local     # NEXT_PUBLIC_API_URL=http://localhost:8000/api
npm install
npm run dev                    # http://localhost:3000
npm run lint
```

| Path | What |
|------|------|
| `app/page.tsx` | Ask page: question, answer with citations, sources, retrieval details |
| `app/documents/page.tsx` | Upload and list documents; polls every 3 s while processing |
| `components/` | AskForm, AnswerCard, SourceList, RetrievalDetails, UploadForm, DocumentTable |
| `lib/api.ts` | The only place that calls the API |
| `types/index.ts` | Shared TypeScript types |

Sample PDFs to upload are in the backend repo under `sample-data/pdf/`. All clinic data is fictional.
