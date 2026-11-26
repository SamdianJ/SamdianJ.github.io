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
            {en ? (
              <>
                Physics for
                <br />
                <em>robotics.</em>
              </>
            ) : (
              <>
                机器人
                <br />
                <em>物理仿真</em>
              </>
            )}
          </h1>
          <p className="lede">
            {en
              ? "I build numerical solvers for cables, soft materials and robot contact. I compare their predictions with measured motion and force."
              : "我为线缆、软材料和机器人接触开发数值求解器，用实测运动和力检验它们的预测。"}
          </p>
          <a className="button" href="#work">
            {en ? "Explore the work" : "查看研究项目"}
          </a>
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
        <div>
          <p className="meta">
            {en ? "Other work / Developer tools" : "其他工作 / 开发工具"}
          </p>
          <h2 id="harness-title">Agent Harness</h2>
          <p className="harness-intro">
            {en
              ? "I built this workflow while developing the Monolithic solver. If a simulation step fails, I can open the same run record in Claude Code or Codex and pick up the investigation."
              : "开发 Monolithic 求解器时，我把日常的排查方法做成了工具。遇到仿真步失败，我可以在 Claude Code 或 Codex 中打开同一份运行记录，接着查下去。"}
          </p>
          <details className="harness-example">
            <summary>{en ? "Inspect a line-search failure" : "查看线搜索失败样例"}</summary>
            <p>
              {en
                ? "In the regression fixture, step 2530 reaches Newton iteration 17. The line search tries 24 step lengths on each of eight retries. All 192 trials are rejected, and the solver rolls back the step."
                : "在回归测试样例中，第 2530 个仿真步进行到第 17 次 Newton 迭代。线搜索重试 8 轮，每轮尝试 24 个步长。192 次尝试均未被接受，求解器回退了这一步。"}
            </p>
          </details>
        </div>
        <ol className="harness-steps">
          <li>
            <h3>{en ? "Plan the change" : "规划改动"}</h3>
            <p>{en
              ? "In Claude Code, the solver architect identifies what the change must preserve. The planner then splits the work into pull requests and specifies a test for each."
              : "在 Claude Code 中，架构助手梳理改动必须保留的求解器特性，规划助手再把工作拆成多个 PR，逐一写明验收条件。"}</p>
          </li>
          <li>
            <h3>{en ? "Reproduce and diagnose" : "复现与诊断"}</h3>
            <p>{en
              ? "Claude Code and Codex share three skills. One replays the failing step from a checkpoint. The others trace contacts from detection to force, or inspect Newton iterations and rejected line-search trials."
              : "Claude Code 与 Codex 共用三项诊断技能。一项从检查点复现失败步，另两项分别追踪接触从检测到受力的过程，以及 Newton 迭代中被拒绝的线搜索步长。"}</p>
          </li>
          <li>
            <h3>{en ? "Verify and hand off" : "验证与交接"}</h3>
            <p>{en
              ? "In Claude Code, I run the regression checks and record the commit, verdict and evidence files in the handoff. The next session can verify the result and see what still needs testing."
              : "我在 Claude Code 中运行回归检查，把提交版本、检查结果和证据文件位置写进交接记录。下次会话可以核对结果，也能看到哪些问题还待验证。"}</p>
          </li>
        </ol>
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
