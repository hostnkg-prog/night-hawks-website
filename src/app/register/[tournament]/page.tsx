import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { tournaments } from "@/data/mock-data";

export default async function RegisterPage({ params }: { params: Promise<{ tournament: string }> }) {
  const { tournament } = await params;
  const currentTournament = tournaments.find((item) => item.slug === tournament) ?? tournaments[0];

  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <div className="rounded-[32px] border border-red-900/80 bg-[linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">Registration</p>
          <h1 className="mt-3 text-4xl font-black text-[#F5F5F5]">{currentTournament.name}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#A8A8A8]">Complete the team registration form for this tournament. All details are reviewed before confirmation.</p>

          <form className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Team Name</label>
              <input className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="Night Hawks Alpha" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Team Captain</label>
              <input className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="Captain Name" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Email</label>
              <input type="email" className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="captain@email.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Contact Number</label>
              <input className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="+91 98765 43210" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Game ID</label>
              <input className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="IGN / handle" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Discord ID</label>
              <input className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="Captain#1234" />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <label className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">Additional Information</label>
              <textarea rows={5} className="w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none ring-0 placeholder:text-[#A8A8A8]" placeholder="Roster notes or special requirements" />
            </div>
            <div className="lg:col-span-2 flex flex-wrap gap-3">
              <button type="submit" className="inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909]">Submit Registration</button>
              <Link href={`/tournaments/${currentTournament.slug}`} className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5]">Cancel</Link>
            </div>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
