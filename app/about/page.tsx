import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="page shell aboutPage">
      <SectionLabel>About</SectionLabel>
      <div className="aboutGrid">
        <h1>I build physics<br />simulation systems<br /><span>for robotics.</span></h1>
        <div className="prose largeProse">
          <p>
            My work sits at the intersection of computer graphics, computational mechanics, and robotics. I focus on
            high-performance numerical solvers, deformable-object simulation, contact, multiphysics coupling, and physical calibration.
          </p>
          <p>
            I am particularly interested in the gap between a simulator that produces plausible motion and a simulator that can be
            trusted for engineering decisions, robot training, and task-level evaluation.
          </p>
          <p><a className="textLink" href="https://github.com/SamdianJ">Find me on GitHub · @SamdianJ ↗</a></p>
          <div className="aboutTopics">
            <span>Numerical Solvers</span><span>GPU Computing</span><span>Deformables</span><span>Robot Simulation</span>
            <span>Multiphysics</span><span>Calibration</span><span>Sim2Real</span>
          </div>
        </div>
      </div>
    </section>
  );
}

