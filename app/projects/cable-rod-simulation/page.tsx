import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "Cable / Rod Simulation" };

export default function CablePage() {
  return (
    <section className="caseHero shell">
      <SectionLabel>Project 03 · Cable / Rod Simulation</SectionLabel>
      <h1>Robust cable dynamics<br /><span>for robot interaction.</span></h1>
      <p>
        Cable and rod simulation using Cosserat-rod mechanics, discrete elastic rods, XPBD/VBD-style solvers,
        collision handling, attachments, junctions, and rigid-body coupling.
      </p>
      <div className="metricGrid standaloneMetrics">
        <div><small>Mechanics</small><b>Stretch · Shear · Bend · Twist</b></div>
        <div><small>Interaction</small><b>Contact · Pin · Junction</b></div>
        <div><small>Tasks</small><b>Routing · Grasping · Insertion</b></div>
        <div><small>Compute</small><b>GPU Parallel Solvers</b></div>
      </div>
    </section>
  );
}

