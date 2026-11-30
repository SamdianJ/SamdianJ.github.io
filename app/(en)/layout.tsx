import type { Metadata } from "next";
import { Document } from "@/components/Document";
export const metadata: Metadata = {
  title: {
    default: "Yuting Jiang — Physics for Robotics",
    template: "%s · Yuting Jiang",
  },
  description:
    "Physical RSI, simulation fidelity, cable dynamics, measured calibration, tactile sensing and the Newton Monolithic solver. Research portfolio of Yuting Jiang.",
  icons: { icon: (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
