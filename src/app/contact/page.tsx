import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { organization } from "@/data/mock-data";

const tournamentVideos = [
  { title: "Night Hawks Winter Cup Season 2 Grand Finals", id: "iA_QygKPFcU", href: "https://www.youtube.com/live/iA_QygKPFcU?si=3hIKlQ-YLMmjzLUW" },
  { title: "Real Guild War Grand Finals", id: "MXuxowzR8iw", href: "https://www.youtube.com/live/MXuxowzR8iw?si=-M9Dhkwzz6d8zM7s" },
  { title: "Diwali Champion Grand Finals", id: "e6QZHUqxu-k", href: "https://www.youtube.com/live/e6QZHUqxu-k?si=e-HMuhYPmOXkUs9h" },
  { title: "We Are One Championship Grand Finals", id: "yJApLMR1kLA", href: "https://www.youtube.com/live/yJApLMR1kLA?si=79kU5Y0_St0-vBrW" },
  { title: "We Are One Championship", id: "Q0ZH9XiQ1dU", href: "https://www.youtube.com/live/Q0ZH9XiQ1dU?si=aJXSfdzdkagkM3ER" },
  { title: "Jallikattu Star Championship Grand Finals", id: "wPdCAOnFBzs", href: "https://www.youtube.com/live/wPdCAOnFBzs?si=hMLN-tRW65Tv4wjQ" },
  { title: "Pongal Dhamaka Grand Finals", id: "FMOPn1Nye_k", href: "https://www.youtube.com/live/FMOPn1Nye_k?si=SRe4Ra5HErVhqTt4" },
  { title: "NHK Winter Cup Season 1 Grand Finals", id: "9Vfg8E77qN8", href: "https://www.youtube.com/live/9Vfg8E77qN8?si=eGDtBpQFQpVw_Sit" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main media-updates-page">
        <div className="media-updates-shell rounded-[32px] border border-red-900/80 bg-[linear-gradient(135deg,#240506,#12070b_60%,#090909)] p-6 md:p-8">
          <div className="media-updates-header mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#FFC400]">Media updates</p>
              <h1 className="media-updates-title mt-3 text-4xl font-black text-[#F5F5F5] md:text-5xl">Watch Night Hawks</h1>
            </div>
            <a
              href={`mailto:${organization.email}`}
              className="media-updates-email inline-flex items-center justify-center rounded-full border border-[#FFC400]/70 bg-[#FFC400] px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#12070b] transition hover:-translate-y-0.5 hover:bg-[#ffda4a]"
            >
              Email Night Hawks
            </a>
          </div>

          <div className="media-updates-layout grid gap-6 lg:grid-cols-[0.8fr_1.8fr]">
            <div className="media-updates-contact rounded-[26px] border border-red-900/80 bg-[#12070b]/80 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FFC400]">Official contact</p>
              <div className="mt-5 space-y-4 text-sm text-[#E6DDD7]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">Email</p>
                  <a href={`mailto:${organization.email}`} className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    {organization.email}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">Instagram</p>
                  <a href={organization.instagram} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    @nighthawks_ffm
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">NHK ESPORTS Instagram</p>
                  <a href={organization.instagramEsports} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    @nhk_esports_ffm
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">WhatsApp</p>
                  <a href={organization.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    Community channel
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">Discord</p>
                  <a href={organization.discord} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    Night Hawks community
                  </a>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A8A8A8]">YouTube</p>
                  <a href={organization.youtube} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-base font-semibold text-[#FFC400] hover:underline">
                    @nighthawks_ffm
                  </a>
                </div>
              </div>
            </div>

            <div className="media-updates-broadcasts rounded-[26px] border border-red-900/80 bg-[#0d090b]/80 p-6">
              <div className="media-updates-broadcast-header mb-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#FFC400]">Tournament broadcasts</p>
                  <h2 className="mt-2 text-2xl font-black text-[#F5F5F5]">Grand finals & live matches</h2>
                </div>
                <a href={organization.youtube} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[9px] font-bold uppercase tracking-[0.15em] text-[#FFC400] hover:underline">
                  YouTube channel ↗
                </a>
              </div>

              <div className="media-updates-video-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {tournamentVideos.map((video) => (
                  <a
                    key={video.id}
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="media-updates-video-card group overflow-hidden rounded-[22px] border border-red-900/80 bg-[#090909] text-left shadow-[0_0_0_1px_rgba(255,189,8,0.06)] transition hover:-translate-y-1 hover:border-[#FFC400]/80"
                    aria-label={`Watch ${video.title} on YouTube`}
                  >
                    <div
                      className="media-updates-thumbnail relative flex aspect-video items-center justify-center overflow-hidden bg-cover bg-center"
                      style={{ backgroundImage: `linear-gradient(0deg,rgba(8,5,7,.48),rgba(8,5,7,.08)),url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)` }}
                      role="img"
                      aria-label={`Thumbnail for ${video.title}`}
                    >
                      <span className="grid h-12 w-16 place-items-center rounded-xl bg-[#e62117] text-xl text-white shadow-lg transition group-hover:scale-110" aria-hidden="true">▶</span>
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-white">YouTube</span>
                    </div>
                    <div className="media-updates-video-copy space-y-2 p-4">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#FFC400]">Tournament video</p>
                      <p className="text-base font-bold text-[#F5F5F5] group-hover:text-[#FFC400]">{video.title}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
