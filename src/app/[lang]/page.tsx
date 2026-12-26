import Image from "next/image";
import { notFound } from "next/navigation";
import {
  EDUCATION,
  EMAIL,
  HARDWARE,
  JOBS,
  LINKS,
  PROJECTS,
  SKILLS,
  SPOKEN,
  STATUS,
  TREVISAN,
  UI,
  type Project,
} from "@/content";
import { isLang, LANGS, type Lang } from "@/i18n";

const LANG_NAMES: Record<Lang, string> = { es: "Español", en: "English" };

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = UI[lang];
  const featured = PROJECTS.filter((p) => p.video || p.image);
  const others = PROJECTS.filter((p) => !p.video && !p.image);

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-10 focus:bg-neon-green focus:px-4 focus:py-2 focus:text-bg-primary"
      >
        {t.skip}
      </a>

      <header className="flex flex-col-reverse gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label={t.nav} className="-ml-2 flex sm:-ml-3">
          {(["projects", "experience", "contact"] as const).map((id) => (
            <a key={id} href={`#${id}`} className="px-2 py-2.5 text-text-secondary hover:text-neon-green sm:px-3">
              {t[id]}
            </a>
          ))}
        </nav>
        <LanguageSwitch lang={lang} label={t.language} />
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <section className="flex min-h-[62dvh] flex-col justify-center py-14 sm:py-20">
          <h1 className="text-[clamp(3rem,19vw,10.5rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-neon-green">
            Danilo{" "}
            <br />
            Ilguisonis
          </h1>
          <div className="mt-10 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
            <p className="text-lg text-text-secondary">{t.role}</p>
            <div>
              <p className="max-w-[34ch] text-balance text-2xl leading-snug sm:text-3xl">{t.intro}</p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-8 inline-block bg-neon-green px-6 py-3 text-lg font-semibold text-bg-primary hover:bg-text-primary"
              >
                {t.write}
              </a>
            </div>
          </div>
        </section>

        <section id="trevisan" aria-labelledby="trevisan-title" className="py-14 sm:py-20">
          <SectionTitle id="trevisan-title">{TREVISAN.name}</SectionTitle>
          <p className="mt-6 max-w-[58ch] text-xl leading-snug sm:text-2xl">{TREVISAN.description[lang]}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr] lg:gap-12">
            <Image
              src={TREVISAN.image}
              alt={`${t.screenshot} ${TREVISAN.name}`}
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 720px, 100vw"
              className="aspect-video w-full border border-text-muted object-cover"
            />
            <div>
              <ul className="list-disc space-y-2 pl-5 marker:text-neon-green">
                {TREVISAN.items[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-text-secondary">{TREVISAN.stack.join(", ")}</p>
              <VisitLink href={TREVISAN.link} lang={lang} />
            </div>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="py-14 sm:py-20">
          <SectionTitle id="projects-title">{t.projects}</SectionTitle>
          <div className="mt-10 space-y-16 sm:space-y-24">
            {featured.map((project) => (
              <article key={project.name} className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:gap-12">
                <Media project={project} lang={lang} />
                <ProjectText project={project} lang={lang} />
              </article>
            ))}
          </div>
          <div className="mt-16 grid gap-x-12 gap-y-12 sm:mt-24 md:grid-cols-2 lg:grid-cols-3">
            {others.map((project) => (
              <article key={project.name}>
                <ProjectText project={project} lang={lang} />
              </article>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-title" className="py-14 sm:py-20">
          <SectionTitle id="experience-title">{t.experience}</SectionTitle>
          <ol className="mt-10 space-y-14">
            {JOBS.map((job) => (
              <li key={job.company} className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
                <div>
                  <h3 className="text-2xl font-bold">{job.company}</h3>
                  <p className="text-text-secondary">{job.role[lang]}</p>
                  <p className="text-text-secondary">{job.period[lang]}</p>
                </div>
                <div>
                  <ul className="max-w-[68ch] list-disc space-y-2 pl-5 marker:text-neon-green">
                    {job.items[lang].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-text-secondary">{job.stack.join(", ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="skills-title" className="py-14 sm:py-20">
          <SectionTitle id="skills-title">{t.skills}</SectionTitle>
          <DefinitionList rows={SKILLS.map((s) => [s.title[lang], s.skills[lang].join(", ")])} />
        </section>

        <section aria-labelledby="about-title" className="py-14 sm:py-20">
          <SectionTitle id="about-title">{t.about}</SectionTitle>
          <DefinitionList
            rows={[
              ...EDUCATION.map((e): [string, string] => [e.period, e.text[lang]]),
              [t.languages, SPOKEN[lang]],
              [t.hardware, HARDWARE[lang]],
            ]}
          />
        </section>
      </main>

      <footer id="contact" className="py-16 sm:py-24">
        <SectionTitle id="contact-title">{t.contact}</SectionTitle>
        <p className="mt-6 text-xl">{t.contactText}</p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-3 inline-block py-2 text-[clamp(1.35rem,5.6vw,3.75rem)] font-bold leading-tight tracking-tight text-neon-green underline decoration-2 underline-offset-8 hover:text-text-primary"
        >
          {EMAIL}
        </a>
        <ul className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-10">
          {LINKS.map((link) => (
            <li key={link.href}>
              {link.name}:{" "}
              <a href={link.href} rel="me" className="inline-block py-2 text-neon-green underline underline-offset-4 hover:text-text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

function LanguageSwitch({ lang, label }: { lang: Lang; label: string }) {
  return (
    <nav aria-label={label} className="flex shrink-0 self-end border border-text-muted sm:self-auto">
      {LANGS.map((code) => (
        // Plain link on purpose: proxy.ts saves the choice, so it works without JavaScript.
        <a
          key={code}
          href={`/?lang=${code}`}
          hrefLang={code}
          lang={code}
          rel="nofollow"
          aria-label={LANG_NAMES[code]}
          aria-current={code === lang ? "true" : undefined}
          className="px-3 py-2.5 font-semibold uppercase leading-none text-text-secondary hover:text-neon-green aria-[current]:bg-neon-green aria-[current]:text-bg-primary"
        >
          {code}
        </a>
      ))}
    </nav>
  );
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-4xl font-bold tracking-tight text-neon-green sm:text-5xl">
      {children}
    </h2>
  );
}

function Media({ project, lang }: { project: Project; lang: Lang }) {
  const frame = "aspect-video w-full border border-text-muted object-cover";
  if (project.video) {
    return (
      <video
        controls
        muted
        loop
        playsInline
        preload="none"
        poster={project.video.poster}
        src={project.video.src}
        aria-label={`${UI[lang].video} ${project.name}`}
        className={frame}
      />
    );
  }
  return (
    <Image
      src={project.image!}
      alt={`${UI[lang].screenshot} ${project.name}`}
      width={1846}
      height={957}
      sizes="(min-width: 1024px) 720px, 100vw"
      className={`${frame} object-left`}
    />
  );
}

function ProjectText({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <div>
      <h3 className="text-2xl font-bold">{project.name}</h3>
      {project.status && <p className="text-neon-green">{STATUS[project.status][lang]}</p>}
      <p className="mt-3 max-w-[62ch]">{project.description[lang]}</p>
      <p className="mt-3 text-text-secondary">{project.tags.join(", ")}</p>
      {project.link && <VisitLink href={project.link} lang={lang} />}
    </div>
  );
}

function VisitLink({ href, lang }: { href: string; lang: Lang }) {
  return (
    <a
      href={href}
      className="mt-3 inline-block py-2 font-semibold text-neon-green underline underline-offset-4 hover:text-text-primary"
    >
      {UI[lang].visit} {new URL(href).host.replace("www.", "")}
    </a>
  );
}

function DefinitionList({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-10 space-y-5">
      {rows.map(([term, text]) => (
        <div key={term} className="grid gap-x-12 md:grid-cols-[1fr_2fr]">
          <dt className="font-bold">{term}</dt>
          <dd className="max-w-[68ch] text-text-secondary">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
