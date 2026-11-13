import { SectionLabel } from "@/components/SectionLabel";

export const metadata = { title: "Newton Tuning" };

const stages = [
  ["01", "Task specification", "Define success in terms of observable task responses, constraints, and failure modes."],
  ["02", "Critical responses", "Identify which physical processes materially influence the task outcome."],
  ["03", "Robot identification", "Separate robot and controller parameters through a dedicated dynamics-identification workflow."],
  ["04", "Parameter partition", "Measure what can be measured directly; isolate the remaining material and contact parameters."],
  ["05", "Material calibration", "Design constitutive-model-aware experiments that excite identifiable material responses."],
  ["06", "Contact calibration", "Fit contact behavior only after material response is sufficiently constrained."],
  ["07", "Task validation", "Validate the calibrated system against the original task metrics, not only isolated experiments."],
];

export default function NewtonTuningPage() {
  return (
    <>
      <section className="caseHero shell">
        <SectionLabel>Project 01 · Newton Tuning</SectionLabel>
        <h1>Task-oriented<br /><span>physical calibration.</span></h1>
        <p>
          A calibration workflow that starts from what the robot task actually observes, then works backward to the
          physical responses, experiments, and parameters that matter.
        </p>
        <div className="caseMeta">
          <div><small>Domain</small><b>Robot Simulation</b></div>
          <div><small>Focus</small><b>Calibration / Tuning</b></div>
          <div><small>Status</small><b>Active Development</b></div>
        </div>
      </section>

      <section className="caseSection shell twoCol">
        <div><SectionLabel>Motivation</SectionLabel><h2>Calibration should begin with the task, not the parameter list.</h2></div>
        <div className="prose">
          <p>
            A simulator can match one isolated experiment and still fail at the robot task. The central design choice
            here is to define task-level observables first, then identify the physical processes that control them.
          </p>
          <p>
            This separates three sources of uncertainty: robot/control dynamics, material response, and contact response.
            Numerical configuration is treated as part of the model validity envelope rather than hidden implementation detail.
          </p>
        </div>
      </section>

      <section className="caseSection shell">
        <SectionLabel>Workflow design</SectionLabel>
        <h2 className="wideHeading">A closed loop from task specification to validated simulation.</h2>
        <div className="pipeline">
          {stages.map(([n, title, desc], i) => (
            <div className="pipelineRow" key={n}>
              <div className="pipelineNumber">{n}</div>
              <div className="pipelineNode">
                <div><h3>{title}</h3><p>{desc}</p></div>
                {i < stages.length - 1 && <span className="pipelineArrow">↓</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="caseSection shell twoCol">
        <div><SectionLabel>Target application · not yet validated</SectionLabel><h2>Cable grasping and connector insertion.</h2></div>
        <div className="prose">
          <p>
            The reference task is a robot arm with a gripper: grasp a cable head, transport it, align it with a router,
            and complete insertion. The task exposes bending and torsional cable response, gripper–cable friction,
            connector–socket contact, robot tracking accuracy, and local geometric tolerances.
          </p>
          <div className="metricGrid">
            <div><small>Response</small><b>Cable tip pose</b></div>
            <div><small>Response</small><b>Insertion force</b></div>
            <div><small>Response</small><b>Shape / curvature</b></div>
            <div><small>Outcome</small><b>Insertion success</b></div>
          </div>
        </div>
      </section>

      <section className="caseSection shell" id="measured-cable">
        <SectionLabel>Measured experiment · cable release</SectionLabel>
        <div className="twoCol">
          <div><h2>What the measurements changed.</h2><div className="metricGrid"><div><small>Viscous model B*</small><b>1.598 mm RMSE</b></div><div><small>SLS model C</small><b>0.844 mm RMSE</b></div><div><small>Dynamic objective</small><b>76.0% reduction</b></div><div><small>Formal outcome</small><b>Rejected validation</b></div></div></div>
          <div className="prose">
            <p>A real cable with 17 cm free length was observed in static configurations and during release. Static shapes constrained bending rigidity and a shared mounting-angle offset. The remaining dynamic mismatch motivated a change in the constitutive model.</p>
            <p>With viscous bending damping, reducing damping preserved oscillation but left the period too long; increasing damping suppressed the motion. A standard linear solid added a relaxing stiffness branch. On the same no-plug observations and scoring mask, coordinate RMSE fell from 1.598 mm to 0.844 mm.</p>
            <p>These numbers describe the fitting recording, not independent validation. The plugged case remains inaccurate and numerically unqualified. The archived outcome stays rejected_validation; this experiment does not establish transferable material constants.</p>
            <a className="textLink" href="https://github.com/SamdianJ/newton-calibration-public">Explore the calibration repository ↗</a>
          </div>
        </div>
      </section>

      <section className="caseSection shell">
        <SectionLabel>Design principle</SectionLabel>
        <blockquote className="bigQuote">
          “Do not calibrate every parameter. Calibrate the smallest identifiable set that controls the responses the task cares about.”
        </blockquote>
      </section>
    </>
  );
}

