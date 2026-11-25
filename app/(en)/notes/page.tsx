import Link from "next/link";
export const metadata = { title: "Technical notes" };
export default function Page() {
  return (
    <section className="shell about">
      <h1>Technical notes</h1>
      <div className="about-copy">
        <p>Find the methods and measurements alongside each project.</p>
        <Link className="text-link" href="/projects/">
          Browse projects
        </Link>
      </div>
    </section>
  );
}
