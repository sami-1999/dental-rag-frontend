"use client";

import { useState } from "react";
import { SendIcon } from "@/components/Icons";

const EXAMPLES = [
  "How much does a root canal cost?",
  "What should I avoid after a tooth extraction?",
  "Can I pay for braces in instalments?",
  "Wisdom tooth ke baad kitne din parhez karna chahiye?",
];

interface Props {
  loading: boolean;
  onSubmit: (question: string) => void;
}

export default function AskForm({ loading, onSubmit }: Props) {
  const [question, setQuestion] = useState("");

  function ask(text: string) {
    setQuestion(text);
    onSubmit(text);
  }

  return (
    <div className="space-y-4">
      <form
        className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-teal-900/5 focus-within:ring-2 focus-within:ring-teal-500 dark:border-slate-700 dark:bg-slate-900"
        onSubmit={(event) => {
          event.preventDefault();
          if (question.trim()) onSubmit(question.trim());
        }}
      >
        <input
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base outline-none placeholder:text-slate-400"
          placeholder="Ask anything, e.g. How much does a filling cost?"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <button
          type="submit"
          disabled={loading || question.trim().length < 3}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-5 py-3 font-semibold text-white shadow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask"}
          {!loading && <SendIcon className="size-4" />}
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-slate-500">Try:</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            disabled={loading}
            onClick={() => ask(example)}
            className="rounded-full border border-teal-200 bg-teal-50/70 px-3.5 py-1.5 text-teal-800 transition hover:bg-teal-100 disabled:opacity-50 dark:border-teal-900 dark:bg-teal-950/50 dark:text-teal-200 dark:hover:bg-teal-900"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
}
