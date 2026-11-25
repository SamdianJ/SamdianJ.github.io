import Link from "next/link";
export const metadata = { title: "演讲" };
export default function Page() {
  return (
    <section className="shell about">
      <h1>演讲</h1>
      <div className="about-copy">
        <p>演讲录像或幻灯片整理完成后会放在这里。目前可在项目页查看实验。</p>
        <Link className="text-link" href="/zh/projects/">
          查看项目
        </Link>
      </div>
    </section>
  );
}
