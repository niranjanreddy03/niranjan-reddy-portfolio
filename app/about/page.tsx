import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cloud, Fingerprint, Footprints } from "lucide-react";
import { Fragment } from "react";

import { PortfolioFrame, PortfolioPageHeading } from "@/components/portfolio-frame";

export const metadata: Metadata = { title: "About | Niranjan Reddy" };

const chapters = [
  {
    id: "cloud", label: "At work", icon: Cloud, title: "Learning cloud support at Globusphere.",
    text: "As an L1 Cloud Engineer Trainee, I’m learning to monitor services and narrow down support issues. My earlier operations internship at Springworks taught me to keep track of open tasks and follow up with the people who can help.",
    href: "/experience", link: "My experience",
  },
  {
    id: "labs", label: "In the lab", icon: Fingerprint, title: "Following a clue through the logs.",
    text: "I study cybersecurity at Lovely Professional University. In TryHackMe labs, I like taking a single alert, looking at the surrounding network traffic, and writing down what the evidence actually tells me.",
    href: "/projects", link: "Explore my projects",
  },
  {
    id: "offline", label: "Off the clock", icon: Footprints, title: "Skateboard out. Laptop closed.",
    text: "When I’ve spent a day with logs, labs, and code, I like to head outside with my skateboard. It gives me a change of pace before I’m back at the keyboard.",
    href: "/contact", link: "Get in touch",
  },
];

export default function AboutPage() {
  return (
    <PortfolioFrame>
      <section className="portfolio-about portfolio-section portfolio-inner-page">
        <div className="portfolio-shell">
          <PortfolioPageHeading index="01 / 06" label="About me" title="Hi, I’m Niranjan." description="I’m a cybersecurity student and cloud engineer trainee based in India. I like the point in an investigation when one small detail starts to explain the rest." />
          <fieldset className="about-chapters">
            <legend className="sr-only">Explore my story</legend>
            {chapters.map(({ id, label, icon: Icon, title, text, href, link }, index) => (
              <Fragment key={id}>
                <input className="sr-only" type="radio" name="about-chapter" id={id} defaultChecked={index === 0} aria-controls={id + "-story"} />
                <label htmlFor={id}><Icon size={18} aria-hidden="true" />{label}</label>
                <section className={`about-story about-story-${id}`} id={id + "-story"} aria-labelledby={id + "-title"}>
                  <div className="about-story-art" aria-hidden="true"><Icon strokeWidth={1.15} /></div>
                  <div className="about-story-copy">
                    <h2 id={id + "-title"}>{title}</h2>
                    <p>{text}</p>
                    <Link href={href} className="portfolio-underlined-link">{link} <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  </div>
                </section>
              </Fragment>
            ))}
          </fieldset>
        </div>
      </section>
    </PortfolioFrame>
  );
}
