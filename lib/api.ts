import type { AskResponse, ClinicDocument } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { Accept: "application/json", ...init?.headers },
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(body?.message ?? `Request failed (${response.status})`);
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}

export async function listDocuments(): Promise<ClinicDocument[]> {
  const body = await request<{ data: ClinicDocument[] }>("/documents");
  return body.data;
}

export async function uploadDocument(file: File, title: string): Promise<ClinicDocument> {
  const form = new FormData();
  form.append("file", file);
  if (title) form.append("title", title);

  const body = await request<{ data: ClinicDocument }>("/documents", { method: "POST", body: form });
  return body.data;
}

export function deleteDocument(id: number): Promise<void> {
  return request<void>(`/documents/${id}`, { method: "DELETE" });
}

export function ask(question: string): Promise<AskResponse> {
  return request<AskResponse>("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
}
