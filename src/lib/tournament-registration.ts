import type { Tournament, TournamentStatus } from "@/data/mock-data";

export type RegistrationState = {
  openByStatusAndDate: boolean;
  hasValidForm: boolean;
  canRegister: boolean;
};

function indiaToday(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function formatIndiaDate(date: string): string {
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(date)) return date;
  const parsed = new Date(`${date}T12:00:00+05:30`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

export function isRegistrationStatusOpen(status: TournamentStatus): boolean {
  return status === "REGISTRATION_OPEN" || status === "REGISTRATION_CLOSING";
}

export function isPublicGoogleFormUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:") return false;
    const host = url.hostname.toLowerCase();
    const path = url.pathname.toLowerCase();

    if (host === "forms.gle") return path.length > 1;
    if (host !== "docs.google.com") return false;
    if (!path.startsWith("/forms/")) return false;
    // Google Forms responder links are /forms/d/e/<id>/viewform (or /forms/<id>/viewform).
    // Reject owner/editor links so the public Register button cannot expose an edit URL.
    return path.endsWith("/viewform") && !path.includes("/edit");
  } catch {
    return false;
  }
}

export function getRegistrationState(tournament: Pick<Tournament, "status" | "registrationStart" | "registrationEnd" | "registrationUrl">, today = indiaToday()): RegistrationState {
  const openByStatusAndDate =
    isRegistrationStatusOpen(tournament.status) &&
    /^\d{4}-\d{2}-\d{2}$/.test(tournament.registrationStart) &&
    /^\d{4}-\d{2}-\d{2}$/.test(tournament.registrationEnd) &&
    tournament.registrationStart <= today &&
    tournament.registrationEnd >= today;
  const hasValidForm = isPublicGoogleFormUrl(tournament.registrationUrl);
  return {
    openByStatusAndDate,
    hasValidForm,
    canRegister: openByStatusAndDate && hasValidForm,
  };
}
