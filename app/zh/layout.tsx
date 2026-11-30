import type { Metadata } from "next";
import { Document } from "@/components/Document";
export const metadata: Metadata = {
  title: { default: "蒋雨廷 · 机器人物理仿真", template: "%s · 蒋雨廷" },
  description:
    "蒋雨廷的物理 RSI、仿真真实性、线缆仿真、物理参数标定、触觉传感和 Newton Monolithic 统一求解器研究。",
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="zh">{children}</Document>;
}
