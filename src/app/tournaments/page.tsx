import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { tournaments } from "@/data/mock-data";
import { getRegistrationState } from "@/lib/tournament-registration";

function displayDate(date: string) {
  const parsed = new Date(`${date}T12:00:00+05:30`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

export default function TournamentsPage() {
  const listedTournaments = tournaments.filter((tournament) => tournament.status !== "DRAFT" && tournament.status !== "CANCELLED");

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <SectionHeading
          eyebrow="Night Hawks events"
          title="Tournament updates"
          description="Confirmed Night Hawks tournament details, schedules, rules, and official registration links."
        />
        {listedTournaments.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {listedTournaments.map((tournament) => {
              const registration = getRegistrationState(tournament);
              return (
                <article key={tournament.slug} className="flex h-full flex-col rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-[#FFC400]/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFC400]">
                      {tournament.status.replaceAll("_", " ")}
                    </span>
                    <span className="text-xs text-[#A8A8A8]">{tournament.game}</span>
                  </div>
                  <h2 className="mt-5 text-2xl font-black text-[#F5F5F5]">{tournament.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#A8A8A8]">{tournament.shortDescription}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-red-900/60 pt-5">
                    <div><dt className="text-[10px] uppercase tracking-[0.16em] text-[#FFC400]">Prize pool</dt><dd className="mt-1 font-bold text-[#F5F5F5]">{tournament.prizePool}</dd></div>
                    <div><dt className="text-[10px] uppercase tracking-[0.16em] text-[#FFC400]">Entry fee</dt><dd className="mt-1 font-bold text-[#F5F5F5]">{tournament.entryFee}</dd></div>
                    <div><dt className="text-[10px] uppercase tracking-[0.16em] text-[#FFC400]">Tournament dates</dt><dd className="mt-1 text-sm text-[#F5F5F5]">{displayDate(tournament.tournamentStart)} – {displayDate(tournament.tournamentEnd)}</dd></div>
                    <div><dt className="text-[10px] uppercase tracking-[0.16em] text-[#FFC400]">Team size</dt><dd className="mt-1 text-sm text-[#F5F5F5]">{tournament.teamSize} players</dd></div>
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href={`/tournaments/${tournament.slug}`} className="inline-flex rounded-full border border-red-700 px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F5F5F5]">View details</Link>
                    {registration.canRegister ? (
                      <a href={tournament.registrationUrl.trim()} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-[#FFC400] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#090909]">Register ↗</a>
                    ) : (
                      <Link href={`/register/${tournament.slug}`} className="inline-flex rounded-full bg-[#FFC400] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#090909]">Registration info</Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-red-900/80 bg-[#12070b] px-6 py-12 text-center md:px-10">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#FFC400]/40 bg-[#FFC400]/10 text-2xl text-[#FFC400]" aria-hidden="true">✦</span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-[#FFC400]">No confirmed events yet</p>
            <h2 className="mt-3 text-3xl font-black text-[#F5F5F5] md:text-4xl">Upcoming tournaments will appear here.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A8A8A8]">We only publish events after the details are confirmed. Follow Night Hawks for the next announcement.</p>
            <Link href="/news" className="mt-6 inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Latest updates</Link>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
