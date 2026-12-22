import Link from "next/link";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { PortfolioFrame } from "@/components/portfolio-frame";
import { PortfolioHashRedirect } from "@/components/portfolio-hash-redirect";
import { CvDownloadLink } from "@/components/cv-download-link";
import styles from "./home.module.css";
import { experiences, projects } from "@/lib/portfolio-content";

const destinations = [
  { number: "01", title: "About", detail: "The person behind the work", href: "/about" },
  { number: "02", title: "Projects", detail: "Security tools and simulations", href: "/projects" },
  { number: "03", title: "Skills", detail: "Cloud operations and security assessment", href: "/skills" },
  { number: "04", title: "Journey", detail: "How I got here", href: "/journey" },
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
            <section className={styles.index} aria-labelledby="home-projects">
              <div className={styles.indexHeading}>
                <h2 id="home-projects">Selected projects</h2>
                <Link href="/projects" aria-label="View all projects">View all <ArrowUpRight size={16} /></Link>
              </div>
              {projects.map((project, index) => (
                <details className={styles.project} key={project.title} name="home-projects" open={index === 0}>
                  <summary>
                    <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    {project.title}
                    <Plus className={styles.toggle} size={18} aria-hidden="true" />
                  </summary>
                  <div className={styles.preview}>
                    <p>{project.description}</p>
                    <ul aria-label="Project skills">
                      {project.stack.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                </details>
              ))}
            </section>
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
