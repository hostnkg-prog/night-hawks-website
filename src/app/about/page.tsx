import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { guilds, leadershipGroups, officialCrew, organization, organizationHistory } from "@/data/mock-data";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main about-page">
        <header className="about-intro">
          <p className="about-kicker">The organization / Est. {organization.established}</p>
          <h1>One name.<br /><span>Many chapters.</span></h1>
          <p>{organization.fullDescription}</p>
          <div className="about-location"><span className="about-location-dot" /> Based in {organization.location}</div>
        </header>

        <section className="about-facts" aria-label="Night Hawks at a glance">
          <article><span>Founded</span><strong>{organization.established}</strong><small>Original organization</small></article>
          <article><span>Tamil Nadu expansion</span><strong>2024</strong><small>Night Hawks TN sub-guild</small></article>
          <article><span>Official guilds</span><strong>{String(guilds.length).padStart(2, "0")}</strong><small>In-game identities</small></article>
        </section>

        <section className="about-history" aria-labelledby="history-heading">
          <div className="about-section-heading">
            <p className="about-kicker">From 2019 to today</p>
            <h2 id="history-heading">Our history</h2>
            <p className="about-section-copy">The milestones that shaped the organization and brought the Tamil Nadu division to the forefront.</p>
          </div>
          <div className="history-list">
            {organizationHistory.map((event, index) => (
              <article className="history-event" key={event.year}>
                <div className="history-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <p className="history-year">{event.year}</p>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="guild-section" aria-labelledby="guild-heading">
          <div className="about-section-heading">
            <p className="about-kicker">Official in-game guilds</p>
            <h2 id="guild-heading">The guild roster</h2>
            <p className="about-section-copy">These are the two official guild identities representing Night Hawks in game.</p>
          </div>
          <div className="guild-grid">
            {guilds.map((guild, index) => (
              <article className="guild-card" key={guild.id}>
                <span className="guild-index">0{index + 1} / NHK</span>
                <Image
                  src={guild.logo}
                  alt={`${guild.name} logo`}
                  width={768}
                  height={768}
                  className="guild-logo"
                />
                <div className="guild-info">
                  <h3>{guild.name}</h3>
                  <div className="guild-id">
                    <p>Guild ID</p>
                    <strong>{guild.id}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="leadership-section" aria-labelledby="leadership-heading">
          <div className="about-section-heading">
            <p className="about-kicker">The people behind the crest</p>
            <h2 id="leadership-heading">Leadership &amp; management</h2>
            <p className="about-section-copy">Meet the founder, Tamil Nadu founders and coaches, and the team handling daily operations.</p>
          </div>
          {leadershipGroups.map((group, groupIndex) => (
            <div className={`leadership-group leadership-group-${groupIndex + 1}`} key={group.title}>
              <h3><span>0{groupIndex + 1}</span>{group.title}</h3>
              <div className="leader-grid">
                {group.people.map((person) => (
                  <article className={`leader-card${"instagram" in person ? "" : " leader-card-no-social"}`} key={person.name}>
                    {"handle" in person && <p className="leader-handle">{person.handle}</p>}
                    <h4>{person.name}</h4>
                    <p className="leader-role">{person.role}</p>
                    {"instagram" in person && (
                      <a href={person.instagram} target="_blank" rel="noopener noreferrer">
                        Instagram <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="about-crew-section" aria-labelledby="crew-heading">
          <div className="about-section-heading">
            <p className="about-kicker">Players &amp; team support</p>
            <h2 id="crew-heading">Official Crew Members</h2>
          </div>
          <div className="about-crew-grid">
            {officialCrew.map((member, index) => (
              <article className="about-crew-card" key={member.name}>
                <span className="about-crew-number">0{index + 1}</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-values" aria-label="Night Hawks mission and vision">
          <article><span className="values-number">01</span><p className="about-kicker">Our mission</p><h3>What we do</h3><p>{organization.mission}</p></article>
          <article><span className="values-number">02</span><p className="about-kicker">Our vision</p><h3>Where we’re going</h3><p>{organization.vision}</p></article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
