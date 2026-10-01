// Séance 4 — types utilitaires pour les réponses d'API.

export interface ApiList<T> {
  items: T[];
  total: number;
}

export interface ApiError {
  code: string;
  message: string;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };
