"use client";

import { useState } from "react";
import AnswerCard, { AnswerSkeleton } from "@/components/AnswerCard";
import AskForm from "@/components/AskForm";
import HowItWorks from "@/components/HowItWorks";
import RetrievalDetails from "@/components/RetrievalDetails";
import SourceList from "@/components/SourceList";
import { ask } from "@/lib/api";
import type { AskResponse } from "@/types";

export default function AskPage() {
  const [result, setResult] = useState<AskResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(question: string) {
    setLoading(true);
    setError(null);
    try {
      setResult(await ask(question));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <section className="space-y-3 text-center">
        <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
          AI answers from your own documents
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Ask <span className="bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent">SmileCare</span> anything
        </h1>
        <p className="mx-auto max-w-xl text-slate-600 dark:text-slate-400">
          Fees, aftercare, appointments and policies: get instant answers with the exact source document.
        </p>
      </section>

      <AskForm loading={loading} onSubmit={submit} />

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      )}

      {loading && <AnswerSkeleton />}

      {!loading && result && (
        <div className="space-y-6">
          <AnswerCard result={result} />
          <SourceList sources={result.sources} />
          <RetrievalDetails chunks={result.retrieval} />
        </div>
      )}

      {!result && !loading && <HowItWorks />}
    </div>
  );
}
