import {
  ChatMessage,
  ChatResponsePayload,
  EstimateRequestPayload,
  EstimateResponsePayload,
  Language,
  LeadRequestPayload,
  ProjectItem,
  ServiceItem,
} from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getServices: () => requestJson<ServiceItem[]>("/api/services"),
  getService: (slug: string) => requestJson<ServiceItem>(`/api/services/${encodeURIComponent(slug)}`),
  getProjects: (category?: string) => {
    const query = category && category !== "all" ? `?category=${encodeURIComponent(category)}` : "";
    return requestJson<ProjectItem[]>(`/api/projects${query}`);
  },
  getProject: (slug: string) => requestJson<ProjectItem>(`/api/projects/${encodeURIComponent(slug)}`),
  estimateProject: (payload: EstimateRequestPayload) =>
    requestJson<EstimateResponsePayload>("/api/estimate", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  createLead: (payload: LeadRequestPayload) =>
    requestJson<{ id: number; telegram_notified: boolean }>("/api/leads", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  sendChat: (message: string, lang: Language, history: ChatMessage[]) =>
    requestJson<ChatResponsePayload>("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message, lang, history }),
    }),
};
