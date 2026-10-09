import Link from "next/link";
import type { TournamentStatus } from "@/data/mock-data";

export type TournamentCardProps = {
  slug: string;
  name: string;
  game: string;
  prizePool: string;
  status: TournamentStatus;
  date: string;
  shortDescription: string;
  teamCount: number;
};

export function TournamentCard({ slug, name, game, prizePool, status, date, shortDescription, teamCount }: TournamentCardProps) {
  return (
    <article className="tournament-card">
      <div className="tournament-card-top">
        <div className="flex items-center justify-between">
          <span className="tournament-status">
            {status.replace("_", " ")}
          </span>
          <span className="tournament-game">{game}</span>
        </div>
        <div>
          <p>Prize pool</p>
          <strong>{prizePool}</strong>
        </div>
      </div>
      <div className="tournament-card-body">
        <div>
          <h3>{name}</h3>
          <p>{shortDescription}</p>
        </div>
        <div className="tournament-meta">
          <span>{date}</span>
          <span>{teamCount} Teams</span>
        </div>
        <div className="tournament-links">
          <Link href={`/tournaments/${slug}`}>
            View Details
          </Link>
          <Link href={`/register/${slug}`}>
            Register
          </Link>
        </div>
      </div>
    </article>
  );
}
