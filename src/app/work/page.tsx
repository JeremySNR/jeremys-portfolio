import { pageMetadata, PageSchema } from "@/utils/seo";
import { work } from "@/resources";
import repositories from "@/components/work/public-repositories.json";
import "./WorkDirectory.css";
import { Projects } from "@/components/work/Projects";

export const metadata = pageMetadata(work);

export default function Work() {
  return (
    <div className="work-index">
      <PageSchema page={work} type="CollectionPage" />
      <h1 className="broadcast-title">
        Project archive.
      </h1>
      <p className="index-intro">Case studies from the companies I’ve built, the software I use for editing video, and my research into how AI agents disagree.</p>
      <Projects headingLevel="h2" selected={["clip-forge", "metachlorian", "modalore", "brink", "quillgon"]} />
      <Projects headingLevel="h2" exclude={["clip-forge", "metachlorian", "modalore", "brink", "quillgon"]} />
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
                  <a href={url}>{name} ↗</a>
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
