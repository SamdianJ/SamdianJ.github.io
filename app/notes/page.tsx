import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "Notes" };

const notes = [
  ["Numerical Methods", "Why solver convergence belongs in the calibration loop", "How timestep, iteration budget, regularization, and convergence alter the effective physical response."],
  ["Deformables", "Contact, constitutive models, and what a task actually observes", "A response-first view of parameter identifiability in contact-rich deformable simulation."],
  ["Sim2Real", "Physical truth vs. task-effective parameters", "When fitted parameters can be useful without being interpretable as intrinsic material constants."],
  ["Linear Solvers", "Block Jacobi, additive Schwarz, and multilevel preconditioning", "A practical view of domain-local solves and global error modes in large coupled systems."],
];

export default function NotesPage() {
  return (
    <section className="page shell">
      <SectionLabel>Notes</SectionLabel>
      <div className="pageIntro"><h1>Working notes on<br />simulation and robotics.</h1><p>Planned writing topics. Full articles are not published yet.</p></div>
      <div className="noteCards">
        {notes.map(([tag, title, desc], i) => (
          <article key={title} className="noteCard"><div><span>{String(i + 1).padStart(2, "0")}</span><small>{tag}</small></div><h2>{title}</h2><p>{desc}</p></article>
        ))}
      </div>
    </section>
  );
}

