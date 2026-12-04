import type { Source } from "@/types";

export default function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return null;

  return (
    <section className="rise space-y-3">
      <h2 className="text-sm font-semibold tracking-wide text-slate-500 uppercase">Sources used in this answer</h2>
      <ol className="grid gap-3 sm:grid-cols-2">
        {sources.map((source) => (
          <li
            key={source.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold">
                <span className="mr-2 rounded-md bg-teal-100 px-1.5 py-0.5 text-xs font-bold text-teal-700 dark:bg-teal-900 dark:text-teal-200">
                  {source.ref}
                </span>
                {source.document_title}
              </p>
              <span className="shrink-0 text-xs font-medium text-teal-700 dark:text-teal-300">
                similarity {source.similarity.toFixed(2)}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-sky-500"
                style={{ width: `${Math.max(0, Math.min(100, source.similarity * 100))}%` }}
              />
            </div>
            <p className="mt-3 line-clamp-4 text-slate-600 dark:text-slate-400">{source.snippet}</p>
            <p className="mt-2 text-xs text-slate-400">Chunk {source.chunk_index}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
