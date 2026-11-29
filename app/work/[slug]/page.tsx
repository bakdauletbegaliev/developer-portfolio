import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((project) => project.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((project) => project.slug === slug);
  if (!p) notFound();
  const next = projects.find((other) => other.slug !== p.slug);
  return (
    <main id="main" className="wrap case">
      <Link className="under back" href="/#work">
        Back to selected work
      </Link>
      <header className="case-title">
        <p className="eyebrow">
          <i />
          {p.kind}
        </p>
        <h1>
          {p.name}
          <em>.</em>
        </h1>
        <p className="intro">{p.summary}</p>
        <div className="tags">
          {p.technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {(p.sourceUrl || p.demoUrl) && (
          <div className="external">
            {p.sourceUrl && (
              <a className="button dark" href={p.sourceUrl}>
                Source code
              </a>
            )}
            {p.demoUrl && (
              <a className="under" href={p.demoUrl}>
                Open live demo
              </a>
            )}
          </div>
        )}
      </header>
      <div className={"case-image frame " + p.theme}>
        <Image
          src={p.image}
          alt={p.alt}
          width={1248}
          height={758}
          sizes="(max-width: 900px) 92vw, 1000px"
          priority
        />
      </div>
      <section className="pair">
        <div>
          <h2>The problem</h2>
          <p>{p.problem}</p>
        </div>
        <div>
          <h2>The approach</h2>
          <p>{p.approach}</p>
        </div>
      </section>
      <section className="split">
        <h2>Engineering decisions</h2>
        <div>
          {p.decisions.map((d) => (
            <article key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="split">
        <h2>Try the workflow</h2>
        <ol>
          {p.walkthrough.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      {next && (
        <p className="next-case">
          Next project{" "}
          <Link className="under" href={"/work/" + next.slug}>
            {next.name}
          </Link>
        </p>
      )}
    </main>
  );
}
