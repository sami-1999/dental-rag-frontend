"use client";

import { useEffect, useState } from "react";
import DocumentTable from "@/components/DocumentTable";
import UploadForm from "@/components/UploadForm";
import { deleteDocument, listDocuments } from "@/lib/api";
import type { ClinicDocument } from "@/types";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<ClinicDocument[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0);

  const hasActive = documents.some((doc) => doc.status === "pending" || doc.status === "processing");

  useEffect(() => {
    let cancelled = false;

    const load = () =>
      listDocuments()
        .then((docs) => {
          if (cancelled) return;
          setDocuments(docs);
          setError(null);
        })
        .catch((e: unknown) => {
          if (!cancelled) setError(e instanceof Error ? e.message : "Could not load documents");
        });

    void load();
    const timer = hasActive ? setInterval(() => void load(), 3000) : undefined;

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [hasActive, version]);

  async function remove(id: number) {
    await deleteDocument(id);
    setVersion((v) => v + 1);
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Clinic documents</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Upload fees, aftercare and policy files. Each file is split into chunks and indexed in the background. When the status turns{" "}
          <b className="text-green-700 dark:text-green-400">ready</b>, you can ask about it on the Ask page.
        </p>
      </section>
      <UploadForm onUploaded={() => setVersion((v) => v + 1)} />
      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      )}
      <DocumentTable documents={documents} onDelete={remove} />
    </div>
  );
}
