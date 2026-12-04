import { FileIcon, TrashIcon } from "@/components/Icons";
import type { ClinicDocument, DocumentStatus } from "@/types";

const STATUS_STYLES: Record<DocumentStatus, { badge: string; dot: string }> = {
  pending: { badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300", dot: "bg-slate-400" },
  processing: { badge: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200", dot: "bg-amber-500 animate-pulse" },
  ready: { badge: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200", dot: "bg-green-500" },
  failed: { badge: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200", dot: "bg-red-500" },
};

interface Props {
  documents: ClinicDocument[];
  onDelete: (id: number) => void;
}

export default function DocumentTable({ documents, onDelete }: Props) {
  if (documents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
        No documents yet. Upload your first file above.
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {documents.map((doc) => (
        <li
          key={doc.id}
          className="rise flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-300">
            <FileIcon className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{doc.title}</p>
            <p className="truncate text-xs text-slate-500">
              {doc.original_filename} · {doc.chunks_count} chunks
            </p>
            {doc.error && <p className="mt-1 text-xs text-red-600">{doc.error}</p>}
          </div>
          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[doc.status].badge}`}>
            <span className={`size-1.5 rounded-full ${STATUS_STYLES[doc.status].dot}`} />
            {doc.status}
          </span>
          <button
            type="button"
            aria-label={`Delete ${doc.title}`}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
            onClick={() => onDelete(doc.id)}
          >
            <TrashIcon className="size-5" />
          </button>
        </li>
      ))}
    </ul>
  );
}
