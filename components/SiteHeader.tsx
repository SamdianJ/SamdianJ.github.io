"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lang, localePath } from "./research";

export function SiteHeader({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "/";
  const page = pathname.replace(/^\/zh(?=\/|$)/, "") || "/";
  const en = lang === "en";
  return (
    <header className="top">
      <div className="shell mast">
        <Link className="wordmark" href={localePath(lang, "/")}>
          <b aria-hidden="true">yj</b>
          <span>Yuting Jiang</span>
        </Link>
        <nav aria-label={en ? "Primary" : "主导航"}>
          <Link href={localePath(lang, "/#work")}>{en ? "Work" : "研究"}</Link>
          <Link href={localePath(lang, "/about/")}>
            {en ? "About" : "关于"}
          </Link>
          <a href="https://github.com/SamdianJ">GitHub</a>
          <Link
            className="locale"
            lang={en ? "zh-Hans" : "en"}
            hrefLang={en ? "zh-Hans" : "en"}
            href={localePath(en ? "zh" : "en", page)}
          >
            {en ? "中文" : "EN"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
