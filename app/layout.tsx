import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "Yuting Jiang — Physics Simulation & Robotics",
    template: "%s — Yuting Jiang",
  },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg` },
  description:
    "Physics simulation, numerical solvers, multiphysics coupling, calibration, and task-oriented robotics simulation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="footer">
          <div className="shell footerInner">
            <span>Yuting Jiang</span>
            <span>Physics · Simulation · Robotics</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

