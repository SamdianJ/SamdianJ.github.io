import Link from "next/link";
import { Study, Lang, localePath, mediaPath, tr } from "./research";

export function ProjectCard({ study, lang }: { study: Study; lang: Lang }) {
  return (
    <article className="work-card">
      <Link
        href={localePath(lang, "/projects/" + study.slug + "/")}
        className="card-link"
      >
        <div className={"thumb thumb-" + study.media}>
          <img
            src={mediaPath(study.media + ".webp")}
            alt={tr(study.alt, lang)}
            loading="lazy"
            width="800"
            height="500"
          />
        </div>
        <div className="card-copy">
          <p className="meta">{tr(study.method, lang)}</p>
          <h3>{tr(study.title, lang)}</h3>
          <p>{tr(study.description, lang)}</p>
        </div>
      </Link>
    </article>
  );
}
