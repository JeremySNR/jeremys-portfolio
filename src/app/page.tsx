import { FiArrowUpRight } from "react-icons/fi";
import { Projects } from "@/components/work/Projects";
import { featuredProjects, projects } from "@/resources/person";
import Link from "next/link";
import { JeremyBio } from "@/components/JeremyBio";
import { BroadcastHero } from "@/components/home/BroadcastHero";
import { PhotoPreview } from "@/components/gallery/PhotoPreview";
import { TravelSeries } from "@/components/blog/TravelSeries";
import { home, news, person } from "@/resources";
import { getTravelPosts } from "@/utils/utils";
import { channels, pillars } from "@/resources/travel";
import { pageMetadata, PageSchema } from "@/utils/seo";
import "./HomeUpdates.css";

export const metadata = pageMetadata(home);

export default function Home() {
  const action = getTravelPosts().length
    ? { href: "#series", label: "Watch & read" }
    : { href: channels.linkedIn, label: "Follow on LinkedIn" };
  const coverage = news.items.filter(item => item.tag === "Travel" && (item.outlet === "TTG" || item.outlet === "Travolution"));
  return (
    <div className="broadcast-home">
      <PageSchema page={home} />
      <BroadcastHero action={action} />
      <section id="series" className="home-section" aria-labelledby="series-title">
        <div className="index-heading">
          <h2 id="series-title">Watch &amp; read.</h2>
          <Link href="/blog">Series index</Link>
        </div>
        <p className="series-intro">Two short videos a week for travel leaders and agents. Each month, one recording becomes a longer article.</p>
        <TravelSeries limit={3} />
        <dl className="travel-pillars">
          {Object.values(pillars).map(pillar => (
            <div key={pillar.title}><dt>{pillar.title}</dt><dd>{pillar.description}</dd></div>
          ))}
        </dl>
      </section>
      <section id="projects" className="home-section home-projects" aria-labelledby="projects-title">
        <div className="index-heading">
          <h2 id="projects-title">Things I’ve built.</h2>
          <Link href="/work">All case studies</Link>
        </div>
        <Projects selected={featuredProjects} showActions />
        <p className="collection-link">
          More tools, experiments and games on <a href={projects.url}>{projects.name} <FiArrowUpRight aria-hidden="true" style={{ verticalAlign: "middle" }} /></a>
        </p>
      </section>
      <section className="home-section travel-reporting" aria-labelledby="trade-title">
        <figure>
          <PhotoPreview path="/broadcast/photos/tc-together-keynote" alt="Jeremy speaking at TC Together in Manchester" sizes="(max-width: 700px) 92vw, 45vw" />
          <figcaption>Jeremy at TC Together, Manchester</figcaption>
        </figure>
        <div>
          <h2 id="trade-title">In the travel press.</h2>
          <ul>{coverage.map(item => (
            <li key={item.link}><span className="archive-meta">{item.outlet}</span><a href={item.link}>{item.title}</a></li>
          ))}</ul>
          <Link href="/news">More press coverage</Link>
        </div>
      </section>
      <section id="contact" className="home-section home-about" aria-label="About and contact">
        <div>
          <h2>About Jeremy.</h2>
          <p><JeremyBio /> He previously co-founded Neural Voice and worked with travel businesses on voice AI.</p>
          <Link className="broadcast-button" href="/about">Jeremy’s background</Link>
        </div>
        <div>
          <h2>Get in touch.</h2>
          <p>Have a question about AI in your travel business? Jeremy also welcomes invitations to speak, join a podcast or comment for the travel press.</p>
          <div className="channel-links">
            <a href={`mailto:${person.email}?subject=AI%20in%20my%20travel%20business`}>Ask Jeremy a question</a>
            <a href={`mailto:${person.email}?subject=Speaking%2C%20podcast%20or%20press%20enquiry`}>Speaking and press enquiries</a>
          </div>
        </div>
      </section>
    </div>
  );
}
