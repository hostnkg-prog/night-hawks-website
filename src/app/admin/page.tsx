import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { adminStats } from "@/data/mock-data";

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">Admin Dashboard</p>
            <h1 className="mt-2 text-4xl font-black text-[#F5F5F5]">Overview</h1>
          </div>
          <span className="rounded-full border border-[#FFC400] bg-[#FFC400]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFC400]">Overview only</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {adminStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-red-900/80 bg-[#12070b] p-6">
              <div className="text-xs uppercase tracking-[0.2em] text-[#A8A8A8]">{stat.label}</div>
              <div className="mt-4 text-4xl font-black text-[#FFC400]">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Recent Activity</h2>
            <div className="mt-6 space-y-4 text-sm text-[#A8A8A8]">
              <div className="border-b border-red-900/60 pb-3">Published Night Hawks Championship</div>
              <div className="border-b border-red-900/60 pb-3">Updated team roster for Night Hawks Elite</div>
              <div className="border-b border-red-900/60 pb-3">Approved 12 new tournament registrations</div>
              <div>Added community news announcement</div>
            </div>
          </div>
          <div className="rounded-3xl border border-red-900/80 bg-[#12070b] p-6">
            <h2 className="text-2xl font-black text-[#F5F5F5]">Quick Access</h2>
            <div className="mt-6 grid gap-3 text-sm text-[#F5F5F5]">
              <Link href="/tournaments" className="rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-left transition hover:border-[#FFC400]/70 hover:text-[#FFC400]">Tournaments</Link>
              <Link href="/collaborators" className="rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-left transition hover:border-[#FFC400]/70 hover:text-[#FFC400]">Collaborators</Link>
              <Link href="/teams" className="rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-left transition hover:border-[#FFC400]/70 hover:text-[#FFC400]">Teams &amp; Jersey</Link>
              <Link href="/news" className="rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-left transition hover:border-[#FFC400]/70 hover:text-[#FFC400]">Services &amp; News</Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
