import { FiArrowUpRight } from "react-icons/fi";
import { pageMetadata, PageSchema } from "@/utils/seo";
import { featuredProjects, projects } from "@/resources/person";
import { work } from "@/resources";
import repositories from "@/components/work/public-repositories.json";
import "./WorkDirectory.css";
import { Projects } from "@/components/work/Projects";

export const metadata = pageMetadata(work);

const highlights = [...featuredProjects, "clip-forge", "metachlorian", "quillgon", "modalore", "brink", "pluribus"];

export default function Work() {
  return (
    <div className="work-index">
      <PageSchema page={work} type="CollectionPage" />
      <h1 className="broadcast-title">
        Projects.
      </h1>
      <p className="index-intro">
        How I test AI travel advice, build tools for my own work and turn a travel quiz into a game.
        {" "}You can try the full collection on <a href={projects.url} className="projects-collection">{projects.name} <FiArrowUpRight aria-hidden="true" style={{ verticalAlign: "middle" }} /></a>
      </p>
      <Projects headingLevel="h2" selected={highlights} />
      <Projects headingLevel="h2" exclude={highlights} />
      <section className="repo-directory" aria-labelledby="repo-heading">
        <h2 id="repo-heading">On GitHub.</h2>
        <p>My public repositories and contributions, grouped by what they do.</p>
        {repositories.map(({ label, repos }) => (
          <details key={label} open={label === "Recent builds"}>
            <summary>
              {label} <span>({repos.length})</span>
            </summary>
            <ul>
              {repos.map(({ name, url, summary }) => (
                <li key={url}>
                  <a href={url}>{name} <FiArrowUpRight aria-hidden="true" style={{ verticalAlign: "middle" }} /></a>
                  <p>{summary}</p>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </section>
    </div>
  );
}
