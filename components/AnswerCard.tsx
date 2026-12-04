import { ToothIcon } from "@/components/Icons";
import type { AskResponse } from "@/types";

function withCitations(answer: string) {
  return answer.split(/(\[\d+\])/g).map((part, index) =>
    /^\[\d+\]$/.test(part) ? (
      <sup
        key={index}
        className="mx-0.5 rounded-md bg-teal-100 px-1.5 py-0.5 text-xs font-bold text-teal-700 dark:bg-teal-900 dark:text-teal-200"
      >
        {part}
      </sup>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export default function AnswerCard({ result }: { result: AskResponse }) {
  return (
    <div
      className={`rise flex gap-4 rounded-2xl border p-5 shadow-sm ${
        result.answered
          ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          : "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/60"
      }`}
    >
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-full text-white ${
          result.answered ? "bg-gradient-to-br from-teal-500 to-sky-500" : "bg-amber-500"
        }`}
      >
        <ToothIcon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="mb-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">
          {result.answered ? "Answer" : "Not found in documents"}
        </p>
        <p className="leading-relaxed whitespace-pre-wrap">{withCitations(result.answer)}</p>
      </div>
    </div>
  );
}

export function AnswerSkeleton() {
  return (
    <div className="flex animate-pulse gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <span className="size-10 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
      <div className="flex-1 space-y-3 pt-1">
        <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
      </div>
    </div>
  );
}
