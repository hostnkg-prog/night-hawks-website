import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RegistrationForm } from "@/components/registration-form";
import { organization, tournaments } from "@/data/mock-data";

export default async function RegisterPage({ params }: { params: Promise<{ tournament: string }> }) {
  const { tournament: slug } = await params;
  const currentTournament = tournaments.find((item) => item.slug === slug);

  if (!currentTournament) notFound();

  const today = new Date().toISOString().slice(0, 10);
  const registrationOpen =
    (currentTournament.status === "REGISTRATION_OPEN" ||
      currentTournament.status === "REGISTRATION_CLOSING") &&
    currentTournament.registrationStart <= today &&
    currentTournament.registrationEnd >= today;

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <div className="rounded-[32px] border border-red-900/80 bg-[linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">Tournament registration</p>
          <h1 className="mt-3 text-3xl font-black text-[#F5F5F5] sm:text-4xl">{currentTournament.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#A8A8A8]">
            {registrationOpen
              ? "Enter accurate captain and team details below. Your email app will prepare a registration request for the Night Hawks team."
              : "Registration for this tournament is currently closed. Please check the tournament listing for future events or contact the organization if you need help."}
          </p>

          <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm sm:grid-cols-3">
            <div><p className="text-xs uppercase tracking-wider text-[#888]">Game</p><p className="mt-1 font-semibold text-[#F5F5F5]">{currentTournament.game}</p></div>
            <div><p className="text-xs uppercase tracking-wider text-[#888]">Team size</p><p className="mt-1 font-semibold text-[#F5F5F5]">{currentTournament.teamSize} players</p></div>
            <div><p className="text-xs uppercase tracking-wider text-[#888]">Registration closes</p><p className="mt-1 font-semibold text-[#F5F5F5]">{currentTournament.registrationEnd}</p></div>
          </div>

          {registrationOpen ? (
            <RegistrationForm tournamentName={currentTournament.name} contactEmail={organization.email} />
          ) : (
            <div className="mt-8 rounded-2xl border border-red-800/70 bg-black/20 p-6">
              <p className="font-bold text-[#F5F5F5]">Registration is not accepting entries</p>
              <p className="mt-2 text-sm leading-7 text-[#A8A8A8]">
                We do not want to accept entries for an expired or closed event by mistake. For questions, contact{" "}
                <a className="text-[#FFC400] underline underline-offset-4" href={`mailto:${organization.email}`}>{organization.email}</a>.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/tournaments" className="inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Browse Tournaments</Link>
                <Link href="/contact" className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Contact Night Hawks</Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
