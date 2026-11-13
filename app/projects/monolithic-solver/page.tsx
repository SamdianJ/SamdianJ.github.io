import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "Monolithic Solver" };

export default function MonolithicSolverPage() {
  return (
    <section className="caseHero shell">
      <SectionLabel>Project 02 · Monolithic Solver</SectionLabel>
      <h1>Strong coupling for<br /><span>contact-rich manipulation.</span></h1>
      <p>
        A Newton-based framework that assembles rigid, articulated, deformable, and contact terms into a unified nonlinear solve,
        with GPU-oriented linear algebra and preconditioning.
      </p>
      <div className="architecture">
        <div><small>DOFs</small><b>Rigid + Articulation + Deformable</b></div>
        <span>→</span>
        <div><small>Nonlinear system</small><b>Energy / Residual / Hessian</b></div>
        <span>→</span>
        <div><small>Linear solve</small><b>PCG + Domain Preconditioners</b></div>
        <span>→</span>
        <div><small>Globalization</small><b>Regularization + Line Search</b></div>
      </div>
    </section>
  );
}

