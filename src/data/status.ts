/* Service status shown on /[lang]/status. This page is not a live monitor: the Cystence team
   edits this file when something changes and redeploys. Names and descriptions come from the
   dictionaries (legalPages.status.components.items), matched by `key`. */

export type ServiceState = "operational" | "degraded" | "outage" | "maintenance";

export const SERVICE_STATUS: Record<string, ServiceState> = {
  website: "operational",
  finards: "operational",
  taxSync: "operational",
  nova: "operational",
  ai: "operational",
  api: "operational",
};

/* Newest first. Leave empty when there is nothing to report. Text is shown as written (not translated). */
export const INCIDENTS: { date: string; title: string; body: string; state: ServiceState }[] = [];
