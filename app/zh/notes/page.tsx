import Link from "next/link";
export const metadata = { title: "技术笔记" };
export default function Page() {
  return (
    <section className="shell about">
      <h1>技术笔记</h1>
      <div className="about-copy">
        <p>各项目页收录了对应的方法、数据和实验边界。</p>
        <Link className="text-link" href="/zh/projects/">
          查看项目
        </Link>
      </div>
    </section>
  );
}
