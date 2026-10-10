import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { results, tournaments } from "@/data/mock-data";

export default function ResultsPage() {
  const champions = results.filter((result) => result.position === 1);

  return (
    <>
      <SiteHeader />
      <main className="page-main results-page">
        <header className="results-intro">
          <p className="results-kicker">Night Hawks / Tournament archive</p>
          <h1>Past <span>tournaments.</span></h1>
          <p>Look back at our completed tournament highlights and the teams that claimed the title.</p>
        </header>

        <section className="result-archive" aria-label="Past tournaments and champions">
          <article className="past-tournament-card" key="jallikattu-star-championship">
            <div className="past-tournament-details">
              <div className="past-tournament-details-content">
                <p className="results-kicker">Tournament details</p>
                <h2>JALLIKATTU STAR CHAMPIONSHIP</h2>
                <dl>
                  <div><dt>Management</dt><dd>Night Hawks</dd></div>
                  <div><dt>Slots</dt><dd>24 teams</dd></div>
                  <div><dt>Prize pool</dt><dd>₹800</dd></div>
                </dl>
              </div>
            </div>
            <div className="past-tournament-champion">
              <span>Champion</span>
              <span className="past-tournament-team-mark" aria-label="PVS Gaming team mark">PVS</span>
              <strong>PVS GAMING</strong>
            </div>
          </article>
          {champions.map((result) => {
            const event = tournaments.find((tournament) => tournament.name === result.tournament);
            const prizePool = result.prizePool ?? event?.prizePool ?? result.prize;
            const slots = result.slots ?? event?.maxTeams;
            const mode = result.mode ?? event?.format;

            return (
              <article className="past-tournament-card" key={result.tournament}>
                <div className="past-tournament-details">
                  <div className="past-tournament-details-content">
                    <p className="results-kicker">Tournament details</p>
                    <h2>{result.tournament}</h2>
                    <dl>
                      {event?.game && <div><dt>Game</dt><dd>{event.game}</dd></div>}
                      {mode && <div><dt>Mode</dt><dd>{mode}</dd></div>}
                      {slots && <div><dt>Slots</dt><dd>{slots}</dd></div>}
                      {event?.region && <div><dt>Region</dt><dd>{event.region}</dd></div>}
                      {prizePool && <div><dt>Prize pool</dt><dd>{prizePool}</dd></div>}
                    </dl>
                  </div>
                </div>

                <div className="past-tournament-champion">
                  <span>Champion</span>
                  {result.teamLogo ? (
                    <Image
                      src={result.teamLogo}
                      alt={`${result.team} logo`}
                      width={1220}
                      height={1220}
                      sizes="112px"
                    />
                  ) : (
                    <span className="past-tournament-team-mark" aria-label={`${result.team} team mark`}>
                      {result.team.split(/\s+/).map((word) => word[0]).slice(0, 3).join("")}
                    </span>
                  )}
                  <strong>{result.team}</strong>
                </div>
              </article>
            );
          })}
          {champions.length === 0 && (
            <p className="past-tournaments-empty">Past tournament champions will appear here.</p>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
