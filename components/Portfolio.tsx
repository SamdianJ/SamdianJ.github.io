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
      <section className="shell measurement">
        <Link
          className="measure-image"
          href={localePath(lang, "/projects/newton-tuning/#measured-cable")}
        >
          <img
            src={mediaPath("cable-release-fit.webp")}
            loading="lazy"
            alt={
              en
                ? "Measured and simulated cable position during release."
                : "释放过程中线缆垂向位置的实测与模拟曲线。"
            }
            width="1920"
            height="960"
          />
        </Link>
        <div>
          <p className="meta">
            {en ? "Calibration / Measured motion" : "标定 / 实测运动"}
          </p>
          <h2>{en ? "A cable in free release" : "线缆自由释放"}</h2>
          <p>
            {en
              ? "A 17 cm free span, a video recording and two bending models. On the no-plug recording, coordinate error fell from 1.598 to 0.844 mm. Adding the plug exposed the remaining mismatch."
              : "17 cm 的自由段，一次释放录像，两种弯曲模型。无插头记录的坐标误差从 1.598 降至 0.844 mm。装上插头后，模型仍有明显偏差。"}
          </p>
          <Link
            className="text-link"
            href={localePath(lang, "/projects/newton-tuning/#measured-cable")}
          >
            {en ? "Read the experiment" : "阅读实验记录"}
          </Link>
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
