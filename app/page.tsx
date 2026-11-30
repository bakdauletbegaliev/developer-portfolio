import Link from "next/link";
import Image from "next/image";
import { Code2, Database, Layers3 } from "lucide-react";
import { githubUrl, profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Page() {
  const words = profile.name.split(" ");

  return (
    <main id="main" className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <i />
            {profile.role}
          </p>
          <h1>
            {words[0]}
            <br />
            {words.slice(1).join(" ")}
            <em>.</em>
          </h1>
          <p className="intro">{profile.introduction}</p>
          <a className="button dark" href="#work">
            Explore my work
          </a>
        </div>

        <div className="sculpture">
          <Image
            src="/developer-portfolio/images/copper-loop.webp"
            alt=""
            width={920}
            height={820}
            priority
            sizes="(max-width: 700px) 90vw, 48vw"
          />
        </div>
      </section>

      <section id="work" className="section work">
        <h2>
          Selected work<em>.</em>
        </h2>

        <div className="project-grid">
          {projects.map((p) => (
            <article key={p.slug} className="project">
              <Link
                className={"frame " + p.theme}
                href={"/work/" + p.slug}
                aria-label={"Read the " + p.name + " case study"}
              >
                <Image
                  src={p.image}
                  alt={p.alt}
                  width={1248}
                  height={758}
                  sizes="(max-width: 700px) 95vw, 46vw"
                />
              </Link>

              <p className="kind">{p.kind}</p>
              <h3>
                <Link href={"/work/" + p.slug}>{p.name}</Link>
              </h3>
              <p className="summary">{p.summary}</p>

              <div className="tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <Link
                className="under"
                href={"/work/" + p.slug}
                aria-label={"Read case study for " + p.name}
              >
                Read case study
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="me">
        <div>
          <p className="eyebrow">
            <i />
            About me
          </p>
          <h2>
            Learning and growing<em>.</em>
          </h2>
          <p className="about-copy">
            I study at Astana IT University (AITU). I am interested in
            building software that helps people solve everyday problems.
            Working on BugFlow and AI Translate Studio has helped me turn
            ideas into applications others can explore.
          </p>
          <p className="about-copy">
            I want to become a stronger programmer, learn how developers
            work together, and contribute to a real product. I am especially
            interested in how teams review code, fix bugs, and ship new
            features.
          </p>
        </div>
      </section>

      <section className="section about" id="about">
        <div>
          <p className="eyebrow">
            <i />
            About my work
          </p>
          <h2>
            How I build<em>.</em>
          </h2>
          <p className="about-copy">
            I pay attention to what happens after the first click. These
            projects handle the empty state, preserve work between visits, and
            give keyboard users a way through the main flows.
          </p>
          <a className="under" href={githubUrl}>
            Find me on GitHub
          </a>
        </div>

        <div className="approaches">
          {[
            {
              icon: Layers3,
              title: "Interface design",
              text: "Responsive layouts, clear form labels, and explicit loading and error states.",
            },
            {
              icon: Code2,
              title: "Application logic",
              text: "Typed React components, server-side validation, and predictable state changes.",
            },
            {
              icon: Database,
              title: "Data and access",
              text: "Browser persistence, Firebase Authentication, and owner-scoped Firestore rules.",
            },
          ].map((x) => (
            <div className="approach" key={x.title}>
              <x.icon size={20} />
              <div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
