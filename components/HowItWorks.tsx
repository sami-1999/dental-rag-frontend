import { FileIcon, SendIcon, UploadIcon } from "@/components/Icons";

const STEPS = [
  {
    icon: UploadIcon,
    title: "Upload documents",
    text: "Add the clinic's fee list, aftercare instructions and policies as PDF, TXT or MD.",
  },
  {
    icon: SendIcon,
    title: "Ask a question",
    text: "In English or Roman Urdu. The system finds the most relevant parts of your documents.",
  },
  {
    icon: FileIcon,
    title: "Get a cited answer",
    text: "The AI answers only from those parts, with [1] [2] citations. No match? It says so instead of guessing.",
  },
];

export default function HowItWorks() {
  return (
    <section className="rise grid gap-4 sm:grid-cols-3">
      {STEPS.map((step, index) => (
        <div
          key={step.title}
          className="rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-300">
              <step.icon className="size-5" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-400 uppercase">Step {index + 1}</span>
          </div>
          <p className="mt-3 font-semibold">{step.title}</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.text}</p>
        </div>
      ))}
    </section>
  );
}
