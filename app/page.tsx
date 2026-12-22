import Link from "next/link";
import { Fragment } from "react";
import styles from "./home.module.css";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";

import { PortfolioFrame } from "@/components/portfolio-frame";
import { PortfolioHashRedirect } from "@/components/portfolio-hash-redirect";
import { CvDownloadLink } from "@/components/cv-download-link";
import { experiences } from "@/lib/portfolio-content";

const destinations = [
  { number: "01", title: "About", detail: "The person behind the work", href: "/about" },
  { number: "02", title: "Projects", detail: "Security tools and simulations", href: "/projects" },
  { number: "03", title: "Skills", detail: "Cloud operations and security assessment", href: "/skills" },
  { number: "04", title: "Journey", detail: "How I got here", href: "/journey" },
];

const signals = [
  { label: "Cloud", title: "Cloud operations at Globusphere", href: "/experience" },
  { label: "Labs", title: "Inside my security labs", href: "/skills" },
  { label: "Builds", title: "Explore my security projects", href: "/projects" },
];

export default function Home() {
  return (
    <PortfolioFrame>
      <PortfolioHashRedirect />
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="portfolio-shell">
          <div className="portfolio-hero-meta">
            <span>CYBERSECURITY PORTFOLIO / 2026</span>
          </div>
          <div className="portfolio-hero-title-row">
            <h1 id="hero-title">Niranjan<br /><span>Reddy.</span></h1>
            <fieldset className={`portfolio-radar ${styles.radar}`}>
              <legend className="sr-only">Explore my work by focus area</legend>
              <div className={styles.heading}>Explore my work</div>
              <div className="portfolio-radar-field" aria-hidden="true">
                <div className="portfolio-radar-sweep" />
                <span className="portfolio-radar-ring portfolio-radar-ring-one" />
                <span className="portfolio-radar-ring portfolio-radar-ring-two" />
                <span className="portfolio-radar-axis portfolio-radar-axis-x" />
                <span className="portfolio-radar-axis portfolio-radar-axis-y" />
                <span className="portfolio-radar-center" />
                <span className="portfolio-radar-point portfolio-radar-point-one" />
                <span className="portfolio-radar-point portfolio-radar-point-two" />
                <span className="portfolio-radar-point portfolio-radar-point-three" />
              </div>
              {signals.map((signal, index) => (
                <Fragment key={signal.label}>
                  <input className="sr-only" type="radio" name="focus-signal" id={`signal-${index}`} defaultChecked={index === 0} />
                  <label className={styles.choice} htmlFor={`signal-${index}`}>{signal.label}</label>
                  <Link className={styles.destination} href={signal.href}>{signal.title}<ArrowUpRight size={16} aria-hidden="true" /></Link>
                </Fragment>
              ))}
            </fieldset>
          </div>
          <div className="portfolio-hero-content">
            <div>
              <p className="portfolio-role">L1 Cloud Engineer Trainee <span>/</span> Blue Team</p>
              <p className="portfolio-intro">I troubleshoot cloud services, follow alerts through logs, and build tools for defenders.</p>
              <div className="portfolio-hero-actions">
                <Link className="portfolio-primary-link" href="/projects">View projects <ArrowUpRight size={19} /></Link>
                <Link className="portfolio-secondary-link" href="/about">About me <ArrowRight size={17} /></Link>
                <CvDownloadLink
                  className="portfolio-cv-link"
                >
                  Download my CV <ArrowDownToLine size={17} />
                </CvDownloadLink>
              </div>
            </div>
            <div className="portfolio-hero-aside">
              <span>BASED IN INDIA</span>
              <p>I’m training at Globusphere and studying cybersecurity at Lovely Professional University.</p>
            </div>
          </div>
          <div className="portfolio-hero-strip" aria-label="Areas of focus">
            <Link href="/skills">01 <b>Threat detection</b></Link>
            <Link href="/skills">02 <b>Cloud security</b></Link>
            <Link href="/projects">03 <b>Defensive tooling</b></Link>
          </div>
        </div>
      </section>

      <section className="portfolio-home-experience portfolio-section" aria-labelledby="experience-title">
        <div className="portfolio-shell">
          <h2 id="experience-title">Experience</h2>
          <div className="portfolio-simple-list">
            {experiences.slice(0, 2).map((item, index) => (
              <article className="portfolio-list-row portfolio-experience-row" key={item.title}>
                <span className="portfolio-list-index" aria-hidden="true">0{index + 1}</span>
                <strong>
                  {item.title}
                  {item.company && <span className="portfolio-experience-company">{item.company}</span>}
                </strong>
                <span>{item.type}<br /><small>{item.detail}</small></span>
              </article>
            ))}
          </div>
          <Link className="portfolio-secondary-link" href="/experience">
            View all experience <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="portfolio-home-directory portfolio-section" aria-labelledby="explore-title">
        <div className="portfolio-shell">
          <div className="portfolio-section-label"><span>EXPLORE</span> THE PORTFOLIO</div>
          <h2 id="explore-title">Start somewhere.</h2>
          <div className="portfolio-directory-list">
            {destinations.map((item) => (
              <Link href={item.href} key={item.title}>
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
                <ArrowUpRight size={23} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PortfolioFrame>
  );
}
