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
          <p className="byline" lang={en ? "zh-Hans" : "en"}>
            <i aria-hidden="true" />
            {en ? "蒋雨廷" : "Yuting Jiang"}
          </p>
          <h1>{en ? "Yuting Jiang" : "蒋雨廷"}</h1>
          <p className="hero-role">
            {en ? "Senior Physics Engine Engineer at Lightwheel" : "资深物理引擎工程师 in Lightwheel"} /{" "}
            <strong lang="en">Lead of Simulation Solvers</strong>
          </p>
          <p className="lede">
            {en
              ? "At Lightwheel I develop physics solvers, calibrate simulations and align them with real-world behavior. I also build agent workflows for solver development. I lead the solver team and contribute to RoboFinals. As a member of the Newton TSC, I help lead development of Newton’s calibration module."
              : "我在光轮智能负责物理求解器开发、仿真标定和 Sim2Real 对齐，也开发用于求解器研发的 Agent Harness。我带领 Lightwheel 的求解器团队，参与 RoboFinals 项目开发。我也是 Newton TSC 成员，参与主导 Newton 标定模块的开发。"}
          </p>
          <blockquote className="signature">{en ? "“At the next AlphaGo moment, simulation is the game board for physical RSI.”" : "“在下一个 AlphaGo 时刻，仿真是物理 RSI 的棋盘”"}</blockquote>
          <div className="hero-links">
            <a className="button" href="#work">
              {en ? "Explore the work" : "查看研究项目"}
            </a>
            <a className="text-link" href="https://www.linkedin.com/in/jiangyuting/">LinkedIn</a>
          </div>
        </div>
        <figure className="hero-figure">
          <img src={mediaPath("yuting-jiang.webp")} width={1440} height={1080}
            alt={en ? "Two people in front of an indoor garden waterfall" : "两人在室内花园瀑布前合影"} />
        </figure>
      </section>
      <figure className="shell home-film">
        <Film
          name="monolithic-nine-demos-real-time-en"
          alt={en ? "Nine robot manipulation demos with the Monolithic solver" : "Monolithic 求解器的九个机器人操作演示"}
          lang={lang}
        />
        <figcaption>{en ? "Monolithic solver · Nine robot manipulation demos" : "Monolithic 求解器 · 九个机器人操作演示"}</figcaption>
      </figure>
      <WorkGrid lang={lang} />
      <section className="shell harness" id="agent-harness" aria-labelledby="harness-title">
        <p className="meta">{en ? "Other work / Agent-friendly solvers" : "其他工作 / agent-friendly solver"}</p>
        <h2 id="harness-title">Agent Harness</h2>
        <div className="harness-topics">
          <div>
            <h3>{en ? "Agent loops for solver development" : "用 Agent Loop 开发求解器"}</h3>
            <p>{en
              ? "I built an agent loop to automate physics solver development."
              : "我搭建了基于 agent loop 的工作流，用于自动化开发物理求解器。"}</p>
            <details className="harness-example">
              <summary>{en ? "Monolithic development workflow" : "Monolithic 开发工作流设计"}</summary>
              <p>{en
              ? "In the Monolithic workflow, Claude Code and Codex follow different paths depending on the task. For a new module, they break the physics goal into changes with separate acceptance tests, run component tests and validate the full scene. For a bug fix, they first capture the failure in a regression test, then replay the same case to verify the fix."
              : "在 Monolithic 工作流中，Claude Code 和 Codex 按任务规模开展工作。开发新模块时，先把物理目标拆成可独立验收的改动，逐项跑组件测试，最后在完整场景中验证。修复缺陷时，先把失败工况做成回归测试，再用同一工况检查修复结果。"}</p>
            </details>
          </div>
          <div>
            <h3>{en ? "Calibration-driven solver design" : "标定驱动的求解器设计"}</h3>
            <p>{en
              ? "When I add a material parameter, I design an experiment to measure it. I verify the numerical implementation and check whether the measurements distinguish the effects of different parameters."
              : "给求解器加入材料参数时，我也设计能测出它的实验。开发时要验证数值实现，还要检查实验数据能否区分不同参数的影响。"}</p>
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
        {s.introLinks && (
          <div className="source-links">
            {s.introLinks.map((link) => (
              <a className="text-link" key={link.url} href={link.url}>{tr(link.title, lang)}</a>
            ))}
          </div>
        )}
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
      {s.slug === "monolithic-solver" && (
        <section id="designing-for-calibration" className="study-gallery">
          <h2>{en ? "Designing for calibration" : "面向标定的求解器设计"}</h2>
          <div className="calibration-copy">
            <p>{en
              ? "A unified architecture gives us a foundation for matching real behavior across tasks. Different tasks can share the same physical models, parameter definitions, and observables."
              : "统一架构让我们能用同一套物理模型、参数定义和观测量，在不同任务中对照仿真与实测结果，使仿真贴近真实行为。"}</p>
            <p>{en
              ? "The next step is making the calibration loop practical: measure a real interaction, calibrate its parameters, simulate it, compare the results, and validate under different motions and loads."
              : "下一步是把标定流程用起来：测量一次真实交互，标定相关参数，再仿真同一过程，将仿真与实测结果进行比较，最后换用不同的运动轨迹和载荷做验证。"}</p>
            <p>{en ? "That requires:" : "这对求解器提出了四项要求："}</p>
            <ul>
              <li>{en ? "Physical parameters tied to measurable material and contact properties." : "物理参数要对应可测量的材料特性和接触特性。"}</li>
              <li>{en ? "Consistent force and deformation outputs." : "不同任务中的力和形变要按一致的定义输出。"}</li>
              <li>{en ? "Stable behavior as parameters change during optimization." : "优化过程中调整参数时，求解器仍须保持稳定。"}</li>
              <li>{en ? "Efficient execution across many calibration trials." : "求解效率要能支持大量标定试验。"}</li>
            </ul>
            <p>{en
              ? "It also requires distinguishing model errors from numerical and control errors, so that a successful fit remains useful beyond the experiment used to obtain it."
              : "还需要区分模型误差、数值误差和控制误差，这样，通过一次实验拟合出的参数才有望在其他工况下继续适用。"}</p>
            <p><strong>{en
              ? "Matching real behavior should be a core design objective of the solver—and of the architecture around it."
              : "让仿真与真实行为相符，应当是求解器及其整体架构的核心设计目标。"}</strong></p>
            <Link className="text-link" href={localePath(lang, "/projects/newton-tuning/#measured-cable")}>
              {en ? "See calibration experiments" : "查看标定实验"}
            </Link>
          </div>
        </section>
      )}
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
