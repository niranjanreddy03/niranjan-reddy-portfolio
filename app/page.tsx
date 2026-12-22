import Link from "next/link";
import { Fragment } from "react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react";

import { PortfolioFrame } from "@/components/portfolio-frame";
import { PortfolioHashRedirect } from "@/components/portfolio-hash-redirect";
import { CvDownloadLink } from "@/components/cv-download-link";
import styles from "./home.module.css";
import { experiences } from "@/lib/portfolio-content";

const destinations = [
  { number: "01", title: "About", detail: "The person behind the work", href: "/about" },
  { number: "02", title: "Projects", detail: "Security tools and simulations", href: "/projects" },
  { number: "03", title: "Skills", detail: "Cloud operations and security assessment", href: "/skills" },
  { number: "04", title: "Journey", detail: "How I got here", href: "/journey" },
];

const focusAreas = [
  { id: "cloud", label: "Cloud", title: "Cloud operations", detail: "At Globusphere, I’m learning how to check service health and trace support issues.", href: "/experience", action: "See my experience" },
  { id: "labs", label: "Labs", title: "Security investigations", detail: "In TryHackMe labs, I follow alerts through logs and packet captures to piece together what happened.", href: "/skills", action: "Explore my skills" },
  { id: "builds", label: "Builds", title: "Defensive tooling", detail: "I built TheVaultSentry to flag exposed credentials in source code and help prioritize them for review.", href: "/projects", action: "See my projects" },
];

export default function Home() {
  return (
    <PortfolioFrame>
      <PortfolioHashRedirect />
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="portfolio-shell">
          <div className={styles.hero}>
            <div className={styles.intro}>
              <p className={styles.location}>Cybersecurity portfolio · India</p>
              <h1 id="hero-title">Niranjan<br /><span>Reddy.</span></h1>
              <p className={styles.bio}>I’m an L1 cloud engineer trainee and cybersecurity student. I investigate alerts, troubleshoot cloud services, and build tools for defenders.</p>
              <div className="portfolio-hero-actions">
                <Link className="portfolio-primary-link" href="/projects">View projects <ArrowUpRight size={19} /></Link>
                <CvDownloadLink className="portfolio-cv-link">Download my CV <ArrowDownToLine size={17} /></CvDownloadLink>
                <Link className="portfolio-secondary-link" href="/about">About me <ArrowRight size={17} /></Link>
              </div>
            </div>
            <fieldset className={styles.console}>
              <legend className="sr-only">Choose a focus area</legend>
              <div className={styles.caption}>Explore my focus areas</div>
              <div className={styles.scope} aria-hidden="true">
                <div className={styles.dial}><div className={styles.sweep} /></div>
              </div>
              {focusAreas.map((area, index) => (
                <Fragment key={area.id}>
                  <input className="sr-only" type="radio" name="home-focus" id={area.id} defaultChecked={index === 0} aria-controls={area.id + "-panel"} />
                  <label className={styles.marker} htmlFor={area.id} data-area={area.id}>{area.label}</label>
                  <div className={styles.readout} id={area.id + "-panel"}>
                    <h2>{area.title}</h2>
                    <p>{area.detail}</p>
                    <Link href={area.href}>{area.action} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                  </div>
                </Fragment>
              ))}
            </fieldset>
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
