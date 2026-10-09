import Link from "next/link";

export function TeamCard({ name, game, region, description, slug }: { name: string; game: string; region: string; description: string; slug: string; }) {
  return (
    <article className="team-card">
      <div className="team-monogram">
        {name.slice(0, 2).toUpperCase()}
      </div>
      <p className="team-game">{game}</p>
      <h3>{name}</h3>
      <p className="team-region">{region}</p>
      <p>{description}</p>
      <Link href={`/teams/${slug}`}>
        View roster <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
