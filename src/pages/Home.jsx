import { Link } from "react-router-dom";
import harshilImage from "@/assets/images/harshil_pfp.jpg";
import { Seo } from "@/components/seo";
import {
  beyondTheLab,
  homeHero,
  profileLinks,
  writingLinks,
} from "@/data/siteContent";
import { UpdateTimeline } from "@/components/update-timeline";
import { recentUpdates } from "@/data/updates";

const linkClass = "text-primary underline";
const sectionClass = "border-t border-border py-6 sm:py-8";
const headingClass = "editorial-heading text-[1.75rem] text-foreground";

function BioParagraph({ content }) {
  if (typeof content === "string") {
    return <p>{content}</p>;
  }

  return (
    <p>
      {content.map(({ type, href, value }) => {
        if (type === "text") return value;
        if (type === "strong") return <strong key={value}>{value}</strong>;
        if (href.startsWith("/")) {
          return (
            <Link className={linkClass} key={href} to={href}>
              {value}
            </Link>
          );
        }

        return (
          <a className={linkClass} key={href} href={href} target="_blank" rel="noopener noreferrer">
            {value}
          </a>
        );
      })}
    </p>
  );
}

export default function Home() {
  const email = profileLinks.find(({ label }) => label === "Email");
  const portraitLinks = profileLinks.filter(({ label }) =>
    ["GitHub", "LinkedIn"].includes(label),
  );

  return (
    <div className="pb-10">
      <Seo
        title="Harshil Shah | Intelligent Systems and Efficient Computing"
        description="Student researcher studying intelligent systems, Active Inference, embodied intelligence, social cognition, and efficient computation."
        keywords="Harshil Shah, Active Inference, embodied intelligence, robotics, social cognition, multi-agent systems, efficient computation, probabilistic computing, thermodynamic computing"
      />
      <section
        id="research-direction"
        className="grid scroll-mt-24 gap-7 pb-10 pt-3 sm:pb-12 md:grid-cols-[minmax(0,1fr)_13rem] md:gap-12"
        aria-labelledby="home-intro"
      >
        <div>
          <h1 id="home-intro" className="editorial-heading text-[2.625rem] sm:text-[3.25rem]">
            {homeHero.title}
          </h1>
          <div className="mt-5 space-y-4 text-base leading-relaxed sm:mt-6 sm:text-lg">
            {homeHero.paragraphs.map((paragraph, index) => (
              <BioParagraph key={index} content={paragraph} />
            ))}
            <p id="contact" className="scroll-mt-24">
              If you’re working on similar questions, I’d love to{" "}
              <a className={linkClass} href={email.href}>
                hear from you
              </a>
              .
            </p>
          </div>
        </div>
        <div className="w-full max-w-52 md:justify-self-end">
          <div className="overflow-hidden rounded-xl border-4 border-card shadow-md">
            <img
              src={harshilImage}
              alt="Harshil Shah"
              width={1200}
              height={1600}
              className="block h-auto w-full origin-[50%_20%] scale-[1.08]"
            />
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm md:justify-center">
            {portraitLinks.map(({ label, href }) => (
              <li key={href}>
                <a className={linkClass} href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul
            id="writing"
            aria-label="Writing"
            className="mt-2 flex scroll-mt-24 flex-wrap gap-x-5 gap-y-2 text-sm md:justify-center"
          >
            {writingLinks.map(({ href, label }) => (
              <li key={href}>
                <a className={linkClass} href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm md:text-center">
            <a className={linkClass} href={email.href}>
              {email.href.slice("mailto:".length)}
            </a>
          </p>
        </div>
      </section>

      <section id="updates" className={`${sectionClass} scroll-mt-24`} aria-labelledby="home-updates">
        <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2 id="home-updates" className={headingClass}>Recent updates</h2>
          <Link className={linkClass} to="/updates">All updates</Link>
        </div>
        <div className="mt-4">
          <UpdateTimeline items={recentUpdates} compact />
        </div>
      </section>

      <section
        id="beyond-the-lab"
        className={`${sectionClass} scroll-mt-24`}
        aria-labelledby="home-beyond"
      >
        <h2 id="home-beyond" className={headingClass}>Beyond the lab</h2>
        <div className="mt-4 max-w-[72ch] space-y-4 leading-relaxed">
          {beyondTheLab.map((paragraph, index) => (
            <BioParagraph key={index} content={paragraph} />
          ))}
        </div>
      </section>

    </div>
  );
}
