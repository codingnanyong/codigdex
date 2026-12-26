export interface DevelopmentNote {
  id?: string;
  source?: "github-release";
  version?: string;
  url?: string;
  weekStart: string;
  publishedAt: string;
  title: string;
  summary: string;
  body: string;
}
