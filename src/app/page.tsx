import Link from "next/link";
import Image from "next/image";
import { HomeChampionCarousel } from "@/components/home-champion-carousel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { collaborators } from "@/data/collaborators";
import { guilds, organization, results } from "@/data/mock-data";

const organizationStats = [
  { value: String(organization.established), label: "Year established" },
  { value: `0${guilds.length}`, label: "Official in-game guilds" },
  { value: "TN", label: "Home division" },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="home-main">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Independent esports organization / Tamil Nadu, India</p>
            <h1>Rule the<br /><em>night.</em></h1>
            <p className="hero-description">A Tamil Nadu esports organization built around competition, community, and the courage to rise.</p>
            <div className="hero-actions">
              <Link href="/tournaments" className="button button-primary">Upcoming tournaments <span aria-hidden="true">↗</span></Link>
              <Link href="/about" className="text-link">Our story <span aria-hidden="true">→</span></Link>
            </div>
            <div className="hero-footnote"><span>01</span> One crest. One standard. No fear.</div>
          </div>
          <div className="hero-visual">
            <div className="hero-art">
              <Image src="/NightHawks.jpg" alt="Night Hawks hawk crest in gold, silver, and red" fill priority sizes="(max-width: 720px) 100vw, 55vw" className="hero-crest-art" />
              <div className="hero-image-shade" />
              <div className="hero-caption"><span>Night Hawks / Season 2026</span><span>Built to compete</span></div>
            </div>
            <div className="hero-event hero-event-coming">
              <span><i className="live-dot" /> Night Hawks / Tournament desk</span>
              <strong>Next event<br />coming soon.</strong>
              <span>Official announcements land here first.</span>
              <Link href="/tournaments" aria-label="See upcoming Night Hawks tournaments">↗</Link>
            </div>
            <span className="hero-index">NH—26</span>
          </div>
        </section>

        <section className="ticker" aria-label="Night Hawks at a glance">
          <div><strong>2019</strong><span> established</span></div>
          <div><strong>2024</strong><span> Tamil Nadu expansion</span></div>
          <div><strong>02</strong><span> official guilds</span></div>
          <div><strong>TN</strong><span> home division</span></div>
          <p>Own the moment. <span>Carry the crest.</span></p>
        </section>

        <section className="collaborators-section home-section" aria-labelledby="collaborators-title">
          <div className="collaborators-home-heading">
            <div>
              <p className="eyebrow"><span /> 02 / The network</p>
              <h2 id="collaborators-title">Official <em>Collaborators</em></h2>
            </div>
            <Link href="/collaborators" className="collaborators-view-all">
              Meet them all <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="collaborator-marquee" aria-label="Official collaborators">
            <div className="collaborator-marquee-track">
              {[0, 1, 2, 3].map((copy) => (
                <div className="collaborator-marquee-group" aria-hidden={copy > 0} key={copy}>
                  {collaborators.map((collaborator) => (
                    <Link
                      className={`collaborator-tile collaborator-tile-${collaborator.accent}`}
                      href="/collaborators"
                      key={collaborator.slug}
                      tabIndex={copy > 0 ? -1 : undefined}
                    >
                      <Image
                        src={collaborator.logo}
                        alt=""
                        width={768}
                        height={768}
                        sizes="58px"
                        className="collaborator-tile-logo"
                      />
                      <span>
                        <small>Official collaborator</small>
                        <strong>{collaborator.name}</strong>
                      </span>
                      <span className="collaborator-tile-arrow" aria-hidden="true">↗</span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="home-section home-upcoming">
          <div className="section-topline"><span>03 / The calendar</span><Link href="/tournaments">Tournament updates <span aria-hidden="true">↗</span></Link></div>
          <div className="home-upcoming-card">
            <div><p className="eyebrow">The next chapter</p><h2>Upcoming tournaments.<br /><em>Coming soon.</em></h2></div>
            <Link href="/tournaments" className="button button-primary">Tournament updates <span aria-hidden="true">↗</span></Link>
          </div>
        </section>

        <section className="feature-band">
          <div className="feature-number">04</div>
          <div className="feature-copy">
            <p className="eyebrow">A higher standard of play</p>
            <h2>Not just a team.<br /><em>A point of view.</em></h2>
            <p>{organization.fullDescription}</p>
            <Link href="/about" className="button button-light">Get to know us <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="feature-stats">
            {organizationStats.map((stat, index) => (
              <div key={stat.label}><span>0{index + 1}</span><strong>{stat.value}</strong><p>{stat.label}</p></div>
            ))}
          </div>
        </section>

        <section className="results-strip">
          <div className="results-heading"><p className="eyebrow">05 / The archive</p><h2>Past<br /><em>tournaments.</em></h2><Link href="/results" className="text-link">See past tournaments <span aria-hidden="true">→</span></Link></div>
          <HomeChampionCarousel champions={results.filter((result) => result.position === 1)} />
        </section>

        <section className="community-band">
          <p className="eyebrow">From event operations to live broadcasts</p>
          <h2>Need a team<br /><em>behind your event?</em></h2>
          <div><Link href="/news" className="button button-primary">Explore our services <span aria-hidden="true">↗</span></Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
