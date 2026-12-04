export type DocumentStatus = "pending" | "processing" | "ready" | "failed";

export interface ClinicDocument {
  id: number;
  title: string;
  original_filename: string;
  status: DocumentStatus;
  error: string | null;
  chunks_count: number;
  created_at: string;
}

export interface Source {
  ref: number;
  id: number;
  document_title: string;
  chunk_index: number;
  similarity: number;
  snippet: string;
}

export interface RetrievedChunk extends Source {
  passed_threshold: boolean;
}

export interface AskResponse {
  answered: boolean;
  answer: string;
  sources: Source[];
  retrieval: RetrievedChunk[];
}
