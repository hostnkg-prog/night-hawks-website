import Link from "next/link";
import Image from "next/image";
import { organization } from "@/data/mock-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="brand-lockup">
            <Image src="/NightHawks.jpg" width={1220} height={1220} sizes="52px" alt="" className="brand-crest" />
            <span className="brand-name">Night Hawks</span>
          </Link>
          <p>
            Established in 2019. Built in Tamil Nadu. Competing under one Night Hawks crest.
          </p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/tournaments">Tournaments</Link></li>
            <li><Link href="/teams">Teams</Link></li>
            <li><Link href="/news">Our Services</Link></li>
            <li><Link href="/results">Past Tournaments</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h2>Community</h2>
          <ul>
            <li><a href={organization.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={organization.instagramEsports} target="_blank" rel="noopener noreferrer">NHK Esports Instagram</a></li>
            <li><a href={organization.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Channel</a></li>
            <li><a href={organization.discord} target="_blank" rel="noopener noreferrer">Discord</a></li>
            <li><a href={organization.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h2>Get in touch</h2>
          <ul>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms & Conditions</Link></li>
            <li><a href={`mailto:${organization.email}`}>{organization.email}</a></li>
            <li><Link href="/contact">Contact Night Hawks</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© 2026 Night Hawks. All rights reserved.</p>
          <p className="footer-bottom-tagline">One crest. One standard. No fear.</p>
          <a className="footer-back-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
