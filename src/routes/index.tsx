import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { profile, education, skills, projects, certifications } from "../content/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Malavika — Aspiring Python Developer" },
      { name: "description", content: "Portfolio of Malavika, B.Tech CSE student and aspiring Python developer." },
      { property: "og:title", content: "Malavika — Aspiring Python Developer" },
      { property: "og:description", content: "Portfolio of Malavika, B.Tech CSE student and aspiring Python developer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = ["About", "Education", "Skills", "Projects", "Certifications", "Resume", "Contact"];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="reveal mx-auto max-w-5xl px-6 py-20">
      <h2 className="font-serif text-3xl font-bold text-primary md:text-4xl">{title}</h2>
      <div className="mt-2 mb-10 h-1 w-14 rounded-full bg-primary" />
      {children}
    </section>
  );
}

const card = "rounded-xl border border-border bg-card p-6 shadow-xs transition hover:-translate-y-1 hover:shadow-md";

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition ${scrolled ? "border-border bg-background/90 backdrop-blur" : "border-transparent bg-background"}`}>
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#home" className="font-serif text-xl font-bold text-primary">Malavika<span className="text-muted-foreground">.</span></a>
          <ul className="hidden gap-6 md:flex">
            {nav.map((n) => (
              <li key={n}><a href={`#${n.toLowerCase()}`} className="text-sm font-medium text-muted-foreground transition hover:text-primary">{n}</a></li>
            ))}
          </ul>
          <button className="md:hidden text-primary" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
          </button>
        </nav>
        {open && (
          <ul className="border-t border-border bg-background px-6 py-3 md:hidden">
            {nav.map((n) => (
              <li key={n}><a onClick={() => setOpen(false)} href={`#${n.toLowerCase()}`} className="block py-2 text-sm font-medium text-foreground">{n}</a></li>
            ))}
          </ul>
        )}
      </header>

      <main>
        <section id="home" className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-20">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-primary">Welcome</p>
          <h1 className="animate-fade-up mt-4 font-serif text-5xl font-bold md:text-7xl" style={{ animationDelay: ".1s" }}>
            Hi, I'm <span className="text-primary">{profile.name}</span>
          </h1>
          <p className="animate-fade-up mt-6 text-lg text-muted-foreground md:text-2xl" style={{ animationDelay: ".2s" }}>{profile.title}</p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: ".3s" }}>
            <a href="#projects" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">View Projects</a>
            <a href="#contact" className="rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-accent">Contact Me</a>
          </div>
        </section>

        <Section id="about" title="About Me">
          <div className="relative rounded-xl border border-border bg-card py-6 pl-8 pr-6 shadow-xs md:py-8 md:pl-10 md:pr-8">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-l-xl bg-primary" />
            <p className="max-w-3xl leading-8 text-muted-foreground md:text-lg">{profile.about}</p>
          </div>
        </Section>

        <Section id="education" title="Education">
          {education.map((e) => (
            <div key={e.degree} className={`${card} border-l-4 border-l-primary`}>
              <h3 className="text-xl font-semibold">{e.degree}</h3>
              <p className="mt-1 text-primary">{e.school}</p>
              <p className="mt-3 text-sm text-muted-foreground">CGPA: <span className="font-semibold text-foreground">{e.cgpa}</span></p>
            </div>
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-primary/30 bg-accent px-5 py-2 text-sm font-medium text-primary transition hover:bg-primary hover:text-primary-foreground">{s}</span>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6">
            {projects.map((p) => (
              <article key={p.name} className={`${card} border-t-4 border-t-primary md:p-8`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl font-bold">{p.name}</h3>
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">{p.status}</span>
                </div>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{p.description}</p>
                <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">Key Features</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{f}
                    </li>
                  ))}
                </ul>
                <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-primary">Technologies Used</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md border border-primary/30 px-3 py-1 text-xs font-medium text-primary">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" title="Certifications">
          {certifications.length === 0 ? (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-primary/30 bg-accent/30 px-6 py-10 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-primary/20 bg-background text-primary">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M7 9h10M7 13h6" />
                </svg>
              </div>
              <p className="max-w-xl leading-relaxed text-muted-foreground">Certifications and professional learning achievements will be updated soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
             {certifications.map((c) => (
  <a
    key={c.name}
    href={c.link}
    target="_blank"
    rel="noopener noreferrer"
    className={`${card} block cursor-pointer`}
  >
    <h3 className="font-semibold">{c.name}</h3>
    <p className="text-sm text-muted-foreground">
      {c.issuer} {c.year && `· ${c.year}`}
    </p>
    <span className="mt-4 inline-block text-sm font-semibold text-primary">
      View Certificate →
    </span>
  </a>
))}
            </div>
          )}
        </Section>

        <Section id="resume" title="Resume">
          <div className={`${card} flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between`}>
            <p className="text-muted-foreground">Download my resume for a complete overview of my education and skills.</p>
            <a href={profile.resumeUrl} download className="shrink-0 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Download Resume</a>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="rounded-xl border border-border bg-card p-6 text-center shadow-xs md:p-10">
            <h3 className="font-serif text-2xl font-bold text-primary md:text-3xl">Let's Connect</h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted-foreground">I'm open to opportunities, internships and entry-level IT roles.</p>
            <div className="mt-8 grid items-start gap-4 sm:grid-cols-3">
              <div className="min-w-0">
              <a href={`mailto:${profile.email}`} className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-xs transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
                </svg>
                Email Me
              </a>
                <p className="mt-3 break-all text-sm text-muted-foreground">{profile.email}</p>
              </div>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-card px-5 py-3.5 text-sm font-semibold text-primary shadow-xs transition hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn Profile
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-card px-5 py-3.5 text-sm font-semibold text-primary shadow-xs transition hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7.4A5.8 5.8 0 0 0 19.3 3 5.4 5.4 0 0 0 19.1 0S17.9-.4 15 1.5a13.4 13.4 0 0 0-7 0C5.1-.4 3.9 0 3.9 0a5.4 5.4 0 0 0-.2 3A5.8 5.8 0 0 0 2.2 7.1c0 5.8 3.5 7 6.8 7.4A4.8 4.8 0 0 0 8 18v4M8 19c-3 .9-3-1.5-4-2" />
                </svg>
                GitHub Profile
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Malavika. All rights reserved.</footer>
    </div>
  );
}
