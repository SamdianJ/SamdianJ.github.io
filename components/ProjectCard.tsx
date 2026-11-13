import Link from "next/link";

type Props = {
  index: string;
  title: string;
  description: string;
  href: string;
  tags: string[];
};

export function ProjectCard({ index, title, description, href, tags }: Props) {
  return (
    <Link href={href} className="projectCard">
      <div className="projectTopline">
        <span className="projectIndex">{index}</span>
        <span className="arrow">↗</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tagRow">
        {tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </Link>
  );
}

