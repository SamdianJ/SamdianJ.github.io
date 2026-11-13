import Link from "next/link";

const nav = [
  ["Projects", "/projects"],
  ["Notes", "/notes"],
  ["Talks", "/talks"],
  ["About", "/about"],
] as const;

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <div className="shell headerInner">
        <Link className="brand" href="/" aria-label="Home">
          <span className="brandMark">YJ</span>
          <span>Yuting Jiang</span>
        </Link>
        <nav className="nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

