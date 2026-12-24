export type Language = "ru" | "en";
export type ThemeMode = "dark" | "light";

export interface ServiceItem {
  id: number;
  slug: string;
  category: string;
  icon: string;
  title_ru: string;
  title_en: string;
  description_ru: string;
  description_en: string;
  features_ru: string[];
  features_en: string[];
}

export interface ProjectItem {
  id: number;
  slug: string;
  category: string;
  title_ru: string;
  title_en: string;
  summary_ru: string;
  summary_en: string;
  challenge_ru: string;
  challenge_en: string;
  solution_ru: string;
  solution_en: string;
  results_ru: string[];
  results_en: string[];
  tech_stack: string[];
  external_url: string | null;
}

export interface EstimateRequestPayload {
  project_type: "web_app" | "ai_agent" | "automation" | "fullstack_ai";
  complexity: "mvp" | "standard" | "enterprise";
  ai_modules: string[];
  integrations_count: number;
  urgency: "normal" | "fast";
  lang: Language;
}

export interface EstimateResponsePayload {
  min_budget_usd: number;
  max_budget_usd: number;
  min_weeks: number;
  max_weeks: number;
  recommended_stack: string[];
  summary: string;
}

export interface LeadRequestPayload {
  name: string;
  email: string;
  company?: string;
  service_type: string;
  budget_estimate?: string;
  message: string;
  estimate_payload?: Record<string, unknown> | null;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponsePayload {
  reply: string;
  mode: "llm" | "fallback";
  suggested_actions: string[];
}
