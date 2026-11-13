import { ProjectCard } from "@/components/ProjectCard";
import { SectionLabel } from "@/components/SectionLabel";

const projects = [
  ["01", "Newton Tuning", "A task-oriented workflow for system identification, material/contact calibration, and task-level validation.", "/projects/newton-tuning", ["Calibration", "Optimization", "Sim2Real"]],
  ["02", "Monolithic Solver", "A strongly coupled Newton framework for rigid bodies, articulated robots, and deformables under difficult contact.", "/projects/monolithic-solver", ["Newton", "PCG", "Preconditioning"]],
  ["03", "Cable / Rod Simulation", "High-performance cable and rod simulation for manipulation, routing, insertion, and industrial digital-twin tasks.", "/projects/cable-rod-simulation", ["Cosserat Rod", "DER", "VBD"]],
  ["04", "Multiphysics", "Solver architecture for rigid bodies, deformables, fluids, couplers, sensors, and task-level evaluation.", "#", ["DFSPH", "MPM", "Coupling"]],
  ["05", "RoboFinals", "A Newton-native simulation evaluation platform centered on reproducible, physics-grounded robot benchmarks.", "#", ["Evaluation", "Benchmark", "Robotics"]],
] as const;

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <section className="page shell">
      <SectionLabel>Projects</SectionLabel>
      <div className="pageIntro">
        <h1>Selected engineering<br />and research work.</h1>
        <p>Numerical solvers, deformable simulation, calibration pipelines, and robotics evaluation systems.</p>
      </div>
      <div className="projectGrid projectsPageGrid">
        {projects.map(([index, title, description, href, tags]) => (
          <ProjectCard key={index} index={index} title={title} description={description} href={href} tags={[...tags]} />
        ))}
      </div>
    </section>
  );
}

