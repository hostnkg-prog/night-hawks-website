import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { collaborators } from "@/data/collaborators";

export default function CollaboratorsPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main collaborators-page">
        <section className="collaborators-page-intro" aria-labelledby="collaborators-page-title">
          <p className="eyebrow"><span /> Our network</p>
          <h1 id="collaborators-page-title">Official <em>Collaborators</em></h1>
          <p>Meet the organizations alongside Night Hawks as we grow the Tamil Nadu esports community.</p>
        </section>
        <section className="collaborators-detail-grid" aria-label="Night Hawks official collaborators">
          {collaborators.map((collaborator, index) => (
            <article
              className={`collaborator-detail-card collaborator-detail-card-${collaborator.accent}`}
              key={collaborator.slug}
            >
              <div className="collaborator-detail-number">{String(index + 1).padStart(2, "0")}</div>
              <div className="collaborator-detail-logo">
                <Image
                  src={collaborator.logo}
                  alt={`${collaborator.name} logo`}
                  width={768}
                  height={768}
                  sizes="(max-width: 720px) 72vw, 320px"
                />
              </div>
              <div className="collaborator-detail-copy">
                <p>Official collaborator</p>
                <h2>{collaborator.name}</h2>
                <span>{collaborator.description}</span>
              </div>
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
