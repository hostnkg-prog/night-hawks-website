import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const services = [
  {
    number: "01",
    title: "Online Event Management",
    description:
      "Planning, organizing, and managing online tournaments and gaming events from registration to completion.",
    mark: "EVENTS",
  },
  {
    number: "02",
    title: "Streaming Support",
    description:
      "Live-stream setup, match broadcasting, stream management, and technical support.",
    mark: "STREAM",
  },
  {
    number: "03",
    title: "Workforce Services",
    description:
      "Providing skilled staff and team members for event operations, moderation, hosting, and other gaming-related tasks.",
    mark: "CREW",
  },
  {
    number: "04",
    title: "Social Media Management",
    description:
      "Managing social media pages, content posting, promotions, announcements, and audience engagement.",
    mark: "SOCIAL",
  },
  {
    number: "05",
    title: "Contract-Based Services",
    description:
      "Providing dedicated services or team support based on specific project requirements and agreed contracts.",
    mark: "PROJECTS",
  },
];

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-main services-page">
        <section className="services-intro" aria-labelledby="services-title">
          <p className="services-kicker"><span /> Built for the game</p>
          <h1 id="services-title">Our <em>Services</em></h1>
          <p>
            From the first registration to the final broadcast, Night Hawks
            helps gaming communities and event partners bring every competition
            to life.
          </p>
        </section>

        <section className="services-grid" aria-label="Night Hawks services">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="service-mark" aria-hidden="true">{service.mark}</span>
              </div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <span className="service-card-line" aria-hidden="true" />
            </article>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
