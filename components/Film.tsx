"use client";
import { useRef, useState } from "react";
import { Lang, mediaPath } from "./research";

export default function Film({
  name,
  alt,
  lang,
  hero = false,
}: {
  name: string;
  alt: string;
  lang: Lang;
  hero?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const en = lang === "en";
  async function play() {
    const player = video.current;
    if (!player) return;
    setStarted(true);
    player.controls = true;
    player.focus();
    try {
      await player.play();
    } catch {
      if (player.error) setFailed(true);
    }
  }
  return (
    <div
      className={
        "film" + (hero ? " hero-film" : "") + (started ? " started" : "")
      }
    >
      <video
        ref={video}
        playsInline
        controls={started}
        preload="none"
        tabIndex={started ? 0 : -1}
        aria-label={alt}
        poster={mediaPath(name + ".webp")}
        onError={() => setFailed(true)}
      >
        <source src={mediaPath(name + ".mp4")} type="video/mp4" />
      </video>
      {!started && !failed && (
        <button
          className="play"
          type="button"
          onClick={play}
          aria-label={(en ? "Play film. " : "播放影片。") + alt}
        >
          <i aria-hidden="true" />
          <span>{en ? "Play film" : "播放影片"}</span>
          {hero && <small>0:07</small>}
        </button>
      )}
      {failed && (
        <a className="film-fallback" href={mediaPath(name + ".mp4")}>
          {en ? "Open video file" : "打开视频文件"}
        </a>
      )}
    </div>
  );
}
