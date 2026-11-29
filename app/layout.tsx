import type { Metadata } from "next";
import Link from "next/link";
import { Github } from "lucide-react";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/space-grotesk/wght.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import { githubUrl, profile } from "@/content/profile";
import "./portfolio.css";

export const metadata: Metadata = {
  title: {
    default: profile.name + " · Developer portfolio",
    template: "%s · " + profile.name,
  },
  description:
    "Frontend projects by " +
    profile.name +
    ", including AI Translate Studio and BugFlow.",
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-head">
          <div className="wrap nav-inner">
            <Link
              href="/"
              aria-label={profile.name + " home"}
              className="brand"
            >
              <span className="monogram">{initials}</span>
              <b>{profile.name}</b>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/#work">Work</Link>
              <Link href="/#about">About</Link>
              <a className="gh" href={githubUrl}>
                <Github size={16} /> GitHub
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="wrap footer">
          <span>{profile.name}</span>
          <a href={githubUrl}>@{profile.github}</a>
        </footer>
      </body>
    </html>
  );
}
