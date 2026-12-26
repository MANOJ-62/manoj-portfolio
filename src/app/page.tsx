import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
const { experience, capabilities, learning } = localContent.getProfile();
import { localContent } from "@/lib/content/provider";
const projects = localContent.getProjects();
import { SectionHeading, ProjectCard, TextLink } from "@/components/ui";
export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const personal = projects.filter(
    (p) => p.category === "Academic" || p.category === "Client",
  );
  const sections = {
    journey: (
      <section className="section shell">
        <SectionHeading
          eyebrow="01 / THE JOURNEY"
          title="Built through experience."
          description="From core banking to enterprise payments, a career focused on making complex systems work together."
        />
        <div className="journey">
          {experience.map((e, i) => (
            <div className="journey-item" key={e.company}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{e.company}</h3>
                <p>{e.role}</p>
              </div>
              <span className="journey-period">{e.period}</span>
            </div>
          ))}
        </div>
        <TextLink href="/experience/">View full experience</TextLink>
      </section>
    ),
    work: (
      <section className="section shell">
        <SectionHeading
          eyebrow="02 / SELECTED WORK"
          title="Engineering in practice."
          description="A selection of systems, integrations and tools shaped by real business problems."
        />
        <div className="project-grid featured-grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
        <TextLink href="/work/">Explore all work</TextLink>
      </section>
    ),
    capabilities: (
      <section className="section shell">
        <SectionHeading
          eyebrow="03 / CAPABILITIES"
          title="A systems perspective."
          description="The tools and practices I use to build maintainable applications and connect them reliably."
        />
        <div className="capability-grid">
          {capabilities.map(([title, items], i) => (
            <div className="capability" key={title}>
              <span className="mono">0{i + 1} /</span>
              <h3>{title}</h3>
              <p>{items}</p>
            </div>
          ))}
        </div>
      </section>
    ),
    entrepreneurship: (
      <section className="section shell entrepreneurship">
        <div className="entrepreneurship-copy">
          <p className="eyebrow">04 / ENTREPRENEURSHIP</p>
          <h2>
            <span>Building something</span>
            <br className="entrepreneurship-heading-break" />{" "}
            <span>of our own.</span>
          </h2>
          <div className="entrepreneurship-details">
            <h3>TwinKernel Labs</h3>
            <p className="entrepreneurship-role">Co-Founder</p>
            <p className="entrepreneurship-description">
              I co-founded TwinKernel Labs with a shared vision of building
              practical software products and helping businesses solve
              real-world problems through thoughtful engineering.
            </p>
            <a
              className="text-link entrepreneurship-link"
              href="https://twinkernellabs.mrmanoj.in/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore TwinKernel Labs <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <a
          className="venture-brand"
          href="https://twinkernellabs.mrmanoj.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit TwinKernel Labs website (opens in a new tab)"
        >
          <span className="venture-lockup">
            <Image
              src="/logos/twinkernel-mark.svg"
              width={84}
              height={84}
              alt=""
            />
            <span className="venture-wordmark">
              twin<span>kernel</span>
              <small>LABS</small>
            </span>
          </span>
          <span className="venture-caption">SOFTWARE ENGINEERING STUDIO</span>
        </a>
      </section>
    ),
    projects: (
      <section className="section shell">
        <SectionHeading
          eyebrow="05 / BEYOND THE DAY JOB"
          title="Projects beyond enterprise."
          description="Academic and independent projects, each with its own engineering context."
        />
        <div className="project-grid">
          {personal.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>
    ),
    learning: (
      <section className="section shell learning">
        <div>
          <p className="eyebrow">06 / ALWAYS LEARNING</p>
          <h2>
            Curiosity is part
            <br />
            of the work.
          </h2>
        </div>
        <div>
          <p>
            I’m exploring the emerging intersection of intelligent applications
            and dependable system design.
          </p>
          <p className="learning-list">{learning}</p>
          <TextLink href="/about/">More about me</TextLink>
        </div>
      </section>
    ),
    contact: (
      <section className="section shell contact-banner">
        <div>
          <p className="eyebrow">07 / GET IN TOUCH</p>
          <h2>
            Let’s build something
            <br />
            meaningful.
          </h2>
        </div>
        <Link className="button primary" href="/contact/">
          Get in touch <ArrowRight size={17} />
        </Link>
      </section>
    ),
  };
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> SENIOR SOFTWARE ENGINEER / BACKEND
            SYSTEMS
          </p>
          <h1>
            <span className="hero-name">
              {site.name}
              <span className="accent">.</span>
            </span>
            Building reliable backend systems for complex business problems.
          </h1>
          <p className="hero-description">
            I’m a backend engineer working across enterprise payments, banking,
            microservices and distributed applications. My experience spans
            Java, Spring Boot, event-driven architecture, enterprise
            integrations and cloud-native engineering.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/work/">
              Explore Engineering Work <ArrowRight size={17} />
            </Link>
            {site.features.resume && site.resume && (
              <a className="button secondary" href={site.resume} download>
                Download Resume
              </a>
            )}
            {site.features.resume && site.resume && (
              <a className="social-link" href={site.resume}>
                View Resume <ArrowUpRight size={15} />
              </a>
            )}
            <a className="social-link" href={site.github}>
              GitHub <ArrowUpRight size={15} />
            </a>
            <a className="social-link" href={site.linkedin}>
              LinkedIn <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="portrait-frame">
            <Image
              src={site.portrait}
              width="600"
              height="600"
              alt="Manoj R, Senior Software Engineer"
              fetchPriority="high"
            />
          </div>
          <div className="aside-caption">
            <span>JAVA · DISTRIBUTED SYSTEMS</span>
            <span>EST. 2021</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>CURRENTLY AT COGNIZANT</span>
          <span>BUILDING SOFTWARE PROFESSIONALLY SINCE 2021</span>
        </div>
      </section>
      {site.homeSections.map((key) => (
        <div key={key}>{sections[key]}</div>
      ))}
    </>
  );
}
