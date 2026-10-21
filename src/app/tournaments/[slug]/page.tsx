import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { tournaments } from "@/data/mock-data";
import { getRegistrationState } from "@/lib/tournament-registration";

function formatDate(date: string) {
  const parsed = new Date(`${date}T12:00:00+05:30`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

export default async function TournamentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tournament = tournaments.find((item) => item.slug === slug);

  if (!tournament) {
    notFound();
  }

  const { openByStatusAndDate: registrationOpen, canRegister } = getRegistrationState(tournament);
  const registrationUrl = tournament.registrationUrl.trim();

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <section className="rounded-[32px] border border-red-900/80 bg-[radial-gradient(circle_at_top_left,_rgba(196,0,0,0.25),_transparent_20%),linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">{tournament.game}</p>
              <h1 className="mt-3 text-4xl font-black text-[#F5F5F5] sm:text-5xl">{tournament.name}</h1>
            </div>
            <span className="rounded-full bg-[#C40000] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F5]">{tournament.status}</span>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="text-base leading-8 text-[#A8A8A8]">{tournament.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {canRegister ? (
                  <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Register Now ↗</a>
                ) : (
                  <Link href={`/register/${tournament.slug}`} className="inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Registration Details</Link>
                )}
                <Link href="/tournaments" className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Back to Tournaments</Link>
              </div>
            </div>
            <div className="rounded-2xl border border-red-900/80 bg-[#090909] p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><span className="block text-[10px] uppercase tracking-[0.2em] text-[#FFC400]">Prize Pool</span><span className="mt-2 block text-2xl font-black text-[#F5F5F5]">{tournament.prizePool}</span></div>
                <div><span className="block text-[10px] uppercase tracking-[0.2em] text-[#FFC400]">Entry Fee</span><span className="mt-2 block text-xl font-bold text-[#F5F5F5]">{tournament.entryFee}</span></div>
                <div><span className="block text-[10px] uppercase tracking-[0.2em] text-[#FFC400]">Format</span><span className="mt-2 block text-sm text-[#A8A8A8]">{tournament.format}</span></div>
                <div><span className="block text-[10px] uppercase tracking-[0.2em] text-[#FFC400]">Region</span><span className="mt-2 block text-sm text-[#A8A8A8]">{tournament.region}</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Prize Pool</h2>
            <div className="mt-6 space-y-4">
              {tournament.prizes.map((prize) => (
                <div key={prize.position} className="flex items-center justify-between rounded-xl border border-red-900/70 bg-[#090909] px-4 py-3">
                  <span className="text-[#F5F5F5]">{prize.position}{prize.position === 1 ? "st" : prize.position === 2 ? "nd" : prize.position === 3 ? "rd" : "th"}</span>
                  <span className="text-[#FFC400] font-black">{prize.amount}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Schedule</h2>
            <div className="mt-6 space-y-4">
              {tournament.schedule.map((item) => (
                <div key={item.stage} className="border-l-2 border-[#FFC400] pl-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#FFC400]">{item.stage}</div>
                  <div className="mt-2 text-sm text-[#A8A8A8]">{formatDate(item.date)} • {item.time}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Rules</h2>
            <div className="mt-6 space-y-4">
              {tournament.rules.map((rule) => (
                <details key={rule.title} className="rounded-xl border border-red-900/80 bg-[#090909] p-4" open>
                  <summary className="cursor-pointer list-none text-sm font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">{rule.title}</summary>
                  <p className="mt-3 text-sm leading-7 text-[#A8A8A8]">{rule.content}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Registration</h2>
            <div className="mt-6 space-y-4 text-sm text-[#A8A8A8]">
              <div>Registration Start: {formatDate(tournament.registrationStart)}</div>
              <div>Registration End: {formatDate(tournament.registrationEnd)}</div>
              <div>Team Size: {tournament.teamSize}</div>
              <div>Max Teams: {tournament.maxTeams}</div>
            </div>
            {canRegister ? (
              <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Join Tournament ↗</a>
            ) : (
              <Link href={`/register/${tournament.slug}`} className="mt-8 inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Registration Details</Link>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
