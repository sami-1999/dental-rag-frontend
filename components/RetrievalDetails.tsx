"use client";

import { useState } from "react";
import { ChevronIcon } from "@/components/Icons";
import type { RetrievedChunk } from "@/types";

export default function RetrievalDetails({ chunks }: { chunks: RetrievedChunk[] }) {
  const [open, setOpen] = useState(false);

  if (chunks.length === 0) return null;

  return (
    <section className="rise rounded-2xl border border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/60">
      <button
        type="button"
        className="flex w-full items-center justify-between px-5 py-3 text-sm font-medium"
        onClick={() => setOpen(!open)}
      >
        <span>{open ? "Hide" : "Show"} retrieval details</span>
        <ChevronIcon className={`size-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="space-y-2 border-t border-slate-200 p-4 dark:border-slate-800">
          <p className="text-xs text-slate-500">
            The closest chunks found by the vector search. Only chunks above the similarity threshold are sent to the AI.
          </p>
          {chunks.map((chunk) => (
            <div key={chunk.id} className="rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium">
                  {chunk.document_title} <span className="text-slate-400">· chunk {chunk.chunk_index}</span>
                </span>
                <span className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-slate-500">{chunk.similarity.toFixed(3)}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      chunk.passed_threshold
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {chunk.passed_threshold ? "passed threshold" : "below threshold"}
                  </span>
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-500">{chunk.snippet}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
