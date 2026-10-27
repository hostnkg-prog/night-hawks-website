import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { tournaments } from "@/data/mock-data";
import { formatIndiaDate, getRegistrationState } from "@/lib/tournament-registration";

export default function TournamentsPage() {
  const listedTournaments = tournaments.filter((tournament) => !["DRAFT", "CANCELLED", "COMPLETED"].includes(tournament.status));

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
                <article key={tournament.slug} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-red-900/80 bg-[#12070b] transition duration-200 hover:-translate-y-1 hover:border-[#FFC400]/60">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-red-900/60 bg-[radial-gradient(circle_at_top_left,_rgba(196,0,0,0.28),_transparent_45%),linear-gradient(135deg,#240506,#12070b_60%,#090909)]">
                    {tournament.posterUrl ? (
                      <img src={tournament.posterUrl} alt={`${tournament.name} tournament poster`} className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]" />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center px-5 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFC400]">Night Hawks Esports</span>
                        <span className="mt-3 max-w-full text-xl font-black uppercase leading-tight text-[#F5F5F5]">{tournament.name}</span>
                        <span className="mt-3 text-[10px] uppercase tracking-[0.18em] text-[#A8A8A8]">Official tournament poster</span>
                      </div>
                    )}
                    <span className="absolute left-4 top-4 rounded-full border border-[#FFC400]/30 bg-[#090909]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFC400]">
                      {tournament.status.replaceAll("_", " ")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A8A8A8]">{tournament.game}</p>
                    <h2 className="mt-2 text-2xl font-black leading-tight text-[#F5F5F5]">{tournament.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-[#A8A8A8]">{tournament.shortDescription}</p>
                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-red-900/60 pt-5">
                      <div><dt className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8]">Tournament date</dt><dd className="mt-1 text-sm font-bold text-[#F5F5F5]">{formatIndiaDate(tournament.tournamentStart)}</dd></div>
                      <div><dt className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8]">Registration starts</dt><dd className="mt-1 text-sm font-bold text-[#F5F5F5]">{formatIndiaDate(tournament.registrationStart)}</dd></div>
                      <div><dt className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8]">Slots</dt><dd className="mt-1 text-sm font-bold text-[#F5F5F5]">{typeof tournament.registeredTeams === "number" ? `${tournament.registeredTeams} / ${tournament.maxTeams} teams filled` : `${tournament.maxTeams} teams available`}</dd></div>
                      <div><dt className="text-[10px] uppercase tracking-[0.14em] text-[#A8A8A8]">Registration</dt><dd className="mt-1 text-sm font-bold text-[#FFC400]">{registration.canRegister ? "Open now" : tournament.status.replaceAll("_", " ")}</dd></div>
                    </dl>
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <Link href={`/tournaments/${tournament.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-red-700 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-[#F5F5F5] hover:border-[#FFC400]">Tournament details</Link>
                      {registration.canRegister ? (
                        <a href={tournament.registrationUrl.trim()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFC400] px-4 py-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#090909] hover:bg-[#ffda4a]">Register Here ↗</a>
                      ) : (
                        <Link href={`/register/${tournament.slug}`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFC400] px-4 py-3 text-center text-xs font-black uppercase tracking-[0.12em] text-[#090909] hover:bg-[#ffda4a]">Registration info</Link>
                      )}
                    </div>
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
            <Link href="/contact" className="mt-6 inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Media updates</Link>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
