import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";

const projects = [
  {
    index: "01",
    title: "Newton Tuning",
    description: "Task-oriented system identification and physical calibration for robotics simulation.",
    href: "/projects/newton-tuning",
    tags: ["Calibration", "Sim2Real", "Optimization"],
  },
  {
    index: "02",
    title: "Monolithic Solver",
    description: "Strongly coupled rigid–deformable simulation for contact-rich robotic manipulation.",
    href: "/projects/monolithic-solver",
    tags: ["Newton", "PCG", "Contact"],
  },
  {
    index: "03",
    title: "Cable / Rod Simulation",
    description: "Cosserat rods, DER, VBD and robot–cable interaction for industrial manipulation tasks.",
    href: "/projects/cable-rod-simulation",
    tags: ["Cosserat Rod", "VBD", "DER"],
  },
];

export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="heroEyebrow"><span className="statusDot" /> Physics Simulation · Robotics · Computational Mechanics</div>
        <h1>
          Building simulation systems<br />
          <span>that robotics can trust.</span>
        </h1>
        <p className="heroLead">
          I work on numerical methods and physics simulation for robotics, with a focus on deformable objects,
          multiphysics coupling, physical calibration, and task-oriented validation.
        </p>
        <div className="heroActions">
          <Link className="primaryButton" href="/projects">Explore projects <span>→</span></Link>
          <Link className="textLink" href="/about">About my work <span>↗</span></Link>
        </div>
        <div className="heroDiagram" aria-label="Research direction">
          <div>Physics<br />Simulation</div><i>→</i>
          <div>Multiphysics<br />Interaction</div><i>→</i>
          <div>Calibration</div><i>→</i>
          <div>Task-Oriented<br />Simulation</div><i>→</i>
          <div>Sim2Real</div>
        </div>
      </section>

      <section className="section shell featuredExperiment">
        <SectionLabel>Featured experiment · Measured cable</SectionLabel>
        <div className="experimentGrid">
          <div>
            <h2>A better fit starts<br />with a better model.</h2>
            <p className="experimentLead">From viscous bending damping to a standard linear solid: using measured release motion to investigate the limits of a cable model.</p>
            <Link className="textLink" href="/projects/newton-tuning#measured-cable">Read the experiment <span>↗</span></Link>
          </div>
          <div className="resultPanel">
            <span className="resultLabel">No-plug dynamic fit · coordinate RMSE</span>
            <div className="resultValue"><span>1.598</span><i>→</i><strong>0.844<small> mm</small></strong></div>
            <div className="errorBar"><span style={{ width: "100%" }} /></div>
            <div className="errorBar improved"><span style={{ width: "52.82%" }} /></div>
            <p>B* · viscous damping → C · SLS bending</p>
            <div className="resultCaveat">Fit-recording result. Formal validation remains rejected; transfer to the plugged case is not established.</div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionLabel>Selected work</SectionLabel>
        <div className="sectionHeadingRow">
          <h2>Engineering research,<br />from solver to task.</h2>
          <p>Selected projects around robust simulation, physical fidelity, and evaluation for robot interaction.</p>
        </div>
        <div className="projectGrid">
          {projects.map((project) => <ProjectCard key={project.index} {...project} />)}
        </div>
        <Link className="allLink" href="/projects">View all projects <span>→</span></Link>
      </section>

      <section className="section shell focusSection">
        <SectionLabel>Current focus</SectionLabel>
        <div className="focusGrid">
          <div>
            <h2>From “can it simulate?”<br />to “can we trust it?”</h2>
          </div>
          <div className="focusCopy">
            <p>
              Modern robot simulation needs more than plausible motion. The useful question is whether the simulated
              response is sufficiently accurate, identifiable, reproducible, and relevant to the downstream task.
            </p>
            <div className="principles">
              <div><b>01</b><span>Correct physics</span></div>
              <div><b>02</b><span>Reproducible experiments</span></div>
              <div><b>03</b><span>Task-oriented metrics</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell writingSection">
        <SectionLabel>Research notes</SectionLabel>
        <div className="noteList">
          <Link href="/notes"><span>Numerical Methods</span><h3>Why solver convergence belongs in the calibration loop</h3><time>Planned note</time></Link>
          <Link href="/notes"><span>Deformables</span><h3>Contact, constitutive models, and what a task actually observes</h3><time>Planned note</time></Link>
          <Link href="/notes"><span>Sim2Real</span><h3>Physical truth vs. task-effective parameters</h3><time>Planned note</time></Link>
        </div>
      </section>
    </>
  );
}

