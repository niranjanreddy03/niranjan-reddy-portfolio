import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";

import { PortfolioFrame, PortfolioPageHeading } from "@/components/portfolio-frame";
import { capabilities } from "@/lib/portfolio-content";

export const metadata: Metadata = { title: "Skills | Niranjan Reddy" };

export default function SkillsPage() {
  return (
    <PortfolioFrame>
      <section className="portfolio-skills portfolio-section portfolio-inner-page">
        <div className="portfolio-shell">
          <PortfolioPageHeading index="03 / 06" label="Skills" title="Cloud and security skills." description="Explore my cloud training and security certifications. Open a skill to see an example task." />
          <div className="portfolio-capabilities">
            {capabilities.map((item) => (
              <article className="portfolio-capability" key={item.title}>
                <h2>{item.title}</h2>
                <p>{item.basis}</p>
                <div className="portfolio-skill-tree">
                  {item.skills.map((skill) => (
                    <details key={skill.name}>
                      <summary>{skill.name}<ChevronDown size={16} aria-hidden="true" /></summary>
                      <p>{skill.example}</p>
                    </details>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PortfolioFrame>
  );
}
