import Link from "next/link";
import Film from "./Film";
import { ProjectCard } from "./ProjectCard";
import {
  Lang,
  Study,
  figures,
  studies,
  localePath,
  mediaPath,
  tr,
} from "./research";

export function WorkGrid({
  lang,
  standalone = false,
}: {
  lang: Lang;
  standalone?: boolean;
}) {
  const en = lang === "en";
  const heading = en ? "Selected work" : "研究项目";
  return (
    <section className={"shell work" + (standalone ? " alone" : "")} id="work">
      <div className="section-heading">
        {standalone ? <h1>{heading}</h1> : <h2>{heading}</h2>}
      </div>
      <div className="work-grid">
        {studies.map((s) => (
          <ProjectCard key={s.slug} study={s} lang={lang} />
        ))}
      </div>
    </section>
  );
}

export function Home({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <>
      <section className="shell hero">
        <div className="hero-copy">
          <p className="byline">
            <i />
            {en ? "Yuting Jiang" : "蒋雨廷"}
            <span lang={en ? "zh-Hans" : "en"}>
              {en ? "蒋雨廷" : "Yuting Jiang"}
            </span>
          </p>
          <h1>
            Lightwheel <em>{en ? "Lead of Simulation Solvers" : "资产物理引擎工程师"}</em>
          </h1>
          <p className="hero-role" lang="en">
            {en ? "Asset Physics Engine Engineer" : "Lead of Simulation Solvers"}
          </p>
          <p className="lede">
            {en
              ? "I lead development of cable and soft-body solvers that simulate how a cable bends during routing and how a bottle deforms in a robot’s grasp. I also build tactile fingertip models and calibrate simulations against measured cable motion and RJ45 insertion forces."
              : "我负责线缆与软体求解器的开发，模拟机器人理线时线缆的弯曲，以及抓握时柔性瓶身的形变。我也开发指尖触觉传感器模型，用实测的线缆轨迹和 RJ45 插入力标定仿真。"}
          </p>
          <div className="hero-links">
            <a className="button" href="#work">
              {en ? "Explore the work" : "查看研究项目"}
            </a>
            <a className="text-link" href="https://www.linkedin.com/in/jiangyuting/">LinkedIn</a>
          </div>
        </div>
        <figure className="hero-figure">
          <Film
            lang={lang}
            name="hero"
            alt={
              en
                ? "An articulated hand compresses and lifts a deformable bottle."
                : "关节手挤压并抬升柔性瓶身。"
            }
            hero
          />
          <figcaption>
            <span className="figure-title">
              {en ? "Deformable bottle grasp" : "柔性瓶身抓取"}
            </span>
            <Link href={localePath(lang, "/projects/monolithic-solver/")}>
              Monolithic
            </Link>
          </figcaption>
        </figure>
      </section>
      <WorkGrid lang={lang} />
      <section className="shell harness" id="agent-harness" aria-labelledby="harness-title">
        <p className="meta">{en ? "Other work / Solver development" : "其他工作 / 求解器研发"}</p>
        <h2 id="harness-title">Agent Harness</h2>
        <div className="harness-topics">
          <div>
            <h3>{en ? "Agent loops for solver development" : "用 Agent Loop 自动化开发求解器"}</h3>
            <p>{en
              ? "For Monolithic, I use an agent loop to edit the solver, run a simulation and test the change. When a step fails, Claude Code or Codex can replay it from a checkpoint, inspect contact forces or Newton residuals, revise the code and rerun the same case."
              : "开发 Monolithic 时，我用 agent 把修改求解器、运行仿真和回归检查串成循环。如果某一步失败，Claude Code 或 Codex 可以从检查点重放，检查接触力或 Newton 残差，修正代码后重跑同一工况。"}</p>
            <details className="harness-example">
              <summary>{en ? "Inspect a failed step" : "查看一个失败步"}</summary>
              <p>{en
                ? "In one regression fixture, the solver rolls back step 2530. The trace narrows the search to Newton iteration 17, where the line search rejected all 192 trial steps."
                : "一个回归样例在第 2530 步发生回退。沿记录追到第 17 次 Newton 迭代，可以看到线搜索尝试了 192 个步长，全部被拒绝。"}</p>
            </details>
          </div>
          <div>
            <h3>{en ? "Calibration-driven solver design" : "标定驱动的求解器设计"}</h3>
            <p>{en
              ? "When I add a material parameter, I also design the experiment that will let me estimate it. For a cable, I fit bending stiffness from its static shape and estimate damping and relaxation from the motion after release. A recording with a plug attached tests whether those parameters transfer to a new load."
              : "给求解器加入材料参数时，我也设计能测出它的实验。以线缆为例，我用静态弯曲形状拟合弯曲刚度，用松手后的摆动和衰减估计阻尼与松弛参数，再用装上插头的录像检验这组参数能否预测新负载下的运动。"}</p>
            <Link className="text-link" href={localePath(lang, "/projects/newton-tuning/#measured-cable")}>
              {en ? "See the cable measurements" : "查看线缆标定实验"}
            </Link>
          </div>
          <div>
            <h3>Solver Agent Benchmark</h3>
            <p>{en
              ? "I’m designing Solver RL Env to compare how different agent workflows handle the same solver task. Each gets the same starting code, time and compute budget. An independent verifier would run each submission on unseen cases and score its physical accuracy, numerical stability and runtime."
              : "我正在设计 Solver RL Env，用同一道求解器研发题比较不同 agent 工作流。各个 agent 从同一版代码出发，使用相同的时间和算力预算。独立评测器将在隐藏工况上检查提交代码的物理响应、数值稳定性和运行耗时。"}</p>
            <details className="harness-example">
              <summary>{en ? "Explore the first proposed tasks" : "查看首批候选题"}</summary>
              <ul>
                <li>{en ? "Predict when a block on an incline starts to slide under friction." : "改进接触摩擦模型，预测斜面上的物块何时开始滑动。"}</li>
                <li>{en ? "Calibrate a cable from static shapes and release trajectories, then predict motion at an unseen cable length." : "联合标定线缆静态形状与释放轨迹，再预测不同线长下的运动。"}</li>
                <li>{en ? "Keep the residual small when two constraints are nearly redundant." : "改进病态约束的求解，使两条约束几乎重复时的残差仍在容差内。"}</li>
              </ul>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}

function StudyFigure({
  name,
  lang,
}: {
  name: keyof typeof figures;
  lang: Lang;
}) {
  const figure = figures[name];
  const url = mediaPath(figure.file);
  return (
    <figure className="plot">
      <a href={url}>
        <img
          src={url}
          width={figure.width}
          height={figure.height}
          loading="lazy"
          alt={tr(figure.alt, lang)}
        />
      </a>
      <figcaption>{tr(figure.caption, lang)}</figcaption>
    </figure>
  );
}

export function StudyPage({ study: s, lang }: { study: Study; lang: Lang }) {
  const en = lang === "en";
  return (
    <article className={`shell case study-${s.slug}`}>
      <header className="case-head">
        <Link className="back" href={localePath(lang, "/#work")}>
          {en ? "Selected work" : "研究项目"}
        </Link>
        <p className="meta">{tr(s.method, lang)}</p>
        <h1>{tr(s.title, lang)}</h1>
        <p className="case-intro">{tr(s.intro, lang)}</p>
      </header>
      {s.caption && (
        <figure className={"case-film case-" + s.media}>
          <Film name={s.media} alt={tr(s.alt, lang)} lang={lang} />
          <figcaption>{tr(s.caption, lang)}</figcaption>
        </figure>
      )}
      <div className="entries">
        {s.entries.map((e) => (
          <section
            key={e.heading[0]}
            id={e.id}
            className={e.film ? "entry demo-entry" : "entry"}
          >
            <h2>{tr(e.heading, lang)}</h2>
            <div className="entry-copy">
              <p>{tr(e.text, lang)}</p>
              {e.reference && (
                <a className="text-link" href={e.reference.url}>
                  {tr(e.reference.title, lang)}
                </a>
              )}
              {e.figure && <StudyFigure name={e.figure} lang={lang} />}
            </div>
            {e.film && (
              <figure className="demo-film">
                <Film
                  name={e.film.name}
                  alt={tr(e.film.alt, lang)}
                  lang={lang}
                />
                <figcaption>{tr(e.film.caption, lang)}</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>
      {s.galleries?.map((gallery) => (
        <section key={gallery.id} id={gallery.id} className="study-gallery">
          <h2>{tr(gallery.heading, lang)}</h2>
          <div className="gallery-grid">
            {gallery.films.map((film) => (
              <figure key={film.name}>
                <Film name={film.name} alt={tr(film.title, lang)} lang={lang} />
                <figcaption>
                  <h3>{tr(film.title, lang)}</h3>
                  <p>{tr(film.caption, lang)}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      {s.hands && (
        <section className="study-gallery" id="hands">
          <h2>{en ? "Hands and grippers" : "已接入的手与夹爪"}</h2>
          <div className="tactile-hands">
            {s.hands.map((hand) => (
              <div key={hand.name[0]}>
                <h3>{tr(hand.name, lang)}</h3>
                <p>{tr(hand.text, lang)}</p>
                {hand.figures && (
                  <div className="hand-figures">
                    {hand.figures.map((name) => <StudyFigure key={name} name={name} lang={lang} />)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {s.sources && (
        <aside className="credit">
          <strong>{en ? "Code and examples" : "代码与案例"}</strong>
          <div className="source-links">
            {s.sources.map((source) => (
              <a className="text-link" key={source.url} href={source.url}>
                {source.name}
              </a>
            ))}
          </div>
        </aside>
      )}
      {s.credit && (
        <aside className="credit">
          <strong>{en ? "Credits" : "素材署名"}</strong>
          <p>{tr(s.credit, lang)}</p>
        </aside>
      )}
      <div className="more-projects">
        <h2>{en ? "Other projects" : "其他项目"}</h2>
        <div>
          {studies
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <Link
                key={x.slug}
                href={localePath(lang, "/projects/" + x.slug + "/")}
              >
                {tr(x.title, lang)}
              </Link>
            ))}
        </div>
      </div>
    </article>
  );
}

export function About({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <article className="shell about">
      <p className="meta">{en ? "About" : "关于"}</p>
      <h1>{en ? "Yuting Jiang" : "蒋雨廷"}</h1>
      <div className="about-copy">
        <p>
          {en
            ? "My work sits between computational mechanics and robotics. I develop numerical methods for deformable objects and contact, then use robot tasks to test where those models hold up."
            : "我的研究结合计算力学与机器人技术。我开发可变形物体和接触的数值方法，用机器人任务检验模型在哪些工况下有效。"}
        </p>
        <p>
          {en
            ? "A cable held by a gripper is a recurring test in my work. Its shape reveals bending stiffness, its release reveals damping, and the force at a connector tests whether the cable and the robot are exchanging the right load. Related questions led me to tactile readout and fully coupled implicit solvers."
            : "夹爪中的线缆是我反复使用的实验对象。静态形状反映弯曲刚度，释放运动反映阻尼，插头处的作用力则检验线缆与机器人之间的载荷传递。我也沿着这些问题研究触觉读出和统一隐式求解。"}
        </p>
        <a className="text-link" href="https://github.com/SamdianJ">
          GitHub · @SamdianJ
        </a>
      </div>
    </article>
  );
}
