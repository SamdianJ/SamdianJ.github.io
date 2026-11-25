import localFont from "next/font/local";
import { SiteHeader } from "./SiteHeader";
import { Lang, localePath } from "./research";
import Link from "next/link";
import "@/app/globals.css";

const sans = localFont({
  src: "../app/fonts/Geist.woff2",
  weight: "100 900",
  variable: "--sans",
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../app/fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--serif",
  display: "swap",
});
export function Document({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const en = lang === "en";
  return (
    <html
      lang={en ? "en" : "zh-Hans"}
      className={sans.variable + " " + serif.variable}
    >
      <body>
        <a className="skip" href="#main">
          {en ? "Skip to content" : "跳到正文"}
        </a>
        <SiteHeader lang={lang} />
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="shell footer-inner">
            <div>
              <strong>{en ? "Yuting Jiang" : "蒋雨廷"}</strong>
              <span>
                {en ? "Physics simulation for robotics" : "机器人物理仿真"}
              </span>
            </div>
            <nav aria-label={en ? "More" : "更多"}>
              <Link href={localePath(lang, "/about/")}>
                {en ? "About" : "关于"}
              </Link>
              <a href="https://github.com/SamdianJ">GitHub</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
