import Link from "next/link";
export const metadata = { title: "Talks" };
export default function Page() {
  return (
    <section className="shell about">
      <h1>Talks</h1>
      <div className="about-copy">
        <p>
          Presentation materials will appear here when a recording or slide deck
          is available. The project pages contain the current experiments.
        </p>
        <Link className="text-link" href="/projects/">
          Browse projects
        </Link>
      </div>
    </section>
  );
}
