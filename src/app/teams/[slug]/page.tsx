import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { teams } from "@/data/mock-data";

export default async function TeamDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const team = teams.find((item) => item.slug === slug);

  if (!team) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <div className="rounded-[32px] border border-red-900/80 bg-[radial-gradient(circle_at_top_left,_rgba(196,0,0,0.28),_transparent_20%),linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">{team.game}</p>
              <h1 className="mt-3 text-4xl font-black text-[#F5F5F5]">{team.name}</h1>
            </div>
            <Link href="/teams" className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Back to Teams</Link>
          </div>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#A8A8A8]">{team.description}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {team.players.map((player) => (
            <div key={player.name} className="rounded-3xl border border-red-900/80 bg-[#12070b] p-5">
              <div className="text-lg font-black text-[#F5F5F5]">{player.name}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-[#FFC400]">{player.role}</div>
              <p className="mt-4 text-sm leading-7 text-[#A8A8A8]">{player.ign} represents the {player.role} role for this competitive roster.</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
