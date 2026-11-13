import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "Talks" };

export default function TalksPage() {
  return (
    <section className="page shell">
      <SectionLabel>Talks</SectionLabel>
      <div className="pageIntro"><h1>Talks, panels,<br />and technical presentations.</h1><p>Topics reserved for future materials. Event details, slides, and recordings have not been added.</p></div>
      <div className="timeline">
        <article><span className="talkStatus">Materials pending</span><div><small>Multiphysics & Deformables</small><h2>Building Stable Multiphysics Simulation for Robotics</h2><p>Coupling, deformable contact, non-penetration, and practical solver tradeoffs.</p></div></article>
        <article><span className="talkStatus">Materials pending</span><div><small>Solver Design</small><h2>DFSPH in a Modern Robotics Physics Stack</h2><p>Why an SPH solver complements MPM and why DFSPH is useful for larger stable timesteps.</p></div></article>
        <article><span className="talkStatus">Materials pending</span><div><small>CAE × Embodied AI</small><h2>Using Industrial Simulation to Reduce the Sim2Real Gap</h2><p>Calibration, digital twins, task-relevant fidelity, and scalable evaluation.</p></div></article>
      </div>
    </section>
  );
}

