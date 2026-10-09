import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function TournamentsPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main">
        <SectionHeading
          eyebrow="Tournament platform"
          title="Upcoming tournaments"
          description="There are no active tournaments right now. Check back soon for the next Night Hawks event."
        />
        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-red-900/80 bg-[#12070b] px-6 py-12 text-center md:px-10">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-[#FFC400]/40 bg-[#FFC400]/10 text-2xl text-[#FFC400]" aria-hidden="true">
            ✦
          </span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-[#FFC400]">Stay tuned</p>
          <h2 className="mt-3 text-3xl font-black text-[#F5F5F5] md:text-4xl">Coming Soon</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A8A8A8]">
            New tournaments and registration details will be announced here. Follow Night Hawks for updates.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
