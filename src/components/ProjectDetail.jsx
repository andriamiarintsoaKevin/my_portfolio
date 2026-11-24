import { ArrowLeft, ArrowUpRight, Database, Layers, Server } from "lucide-react";
import { translations } from "../translations";
import { projectCatalog } from "../data/projects";
import ProjectImageSlider from "./ui/ProjectImageSlider";

const stackGroups = [
  { key: "front", icon: Layers },
  { key: "back", icon: Server },
  { key: "db", icon: Database },
];

export default function ProjectDetail({ project, lang, onNavigate }) {
  const projectCopy =
    translations[lang]?.projects || translations.fr.projects;
  const labels =
    projectCopy.detailLabels || translations.fr.projects.detailLabels;
  const details =
    projectCopy.details?.[project.slug] ||
    translations.fr.projects.details[project.slug];
  const projectIndex = projectCatalog.findIndex(
    (item) => item.slug === project.slug
  );
  const title = projectCopy.items[projectIndex]?.title || project.slug;

  const handleBack = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate("/#projects");
  };

  return (
    <main className="min-h-screen pb-20 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6">
        <a
          href="/#projects"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {labels.back}
        </a>

        <section className="grid items-center gap-10 py-10 md:grid-cols-2 md:gap-16 md:py-16">
          <div className="flex flex-col items-start gap-5">
            <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {details.category}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.pitch}
            </p>
            {details.sourceNote && (
              <p className="max-w-2xl text-sm text-muted-foreground">
                {details.sourceNote}
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-1">
              {project.repoLinks.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                >
                  {repo.name}
                  <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
                </a>
              ))}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {labels.liveDemo}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border/70 bg-card/80 shadow-xl shadow-primary/5">
            <ProjectImageSlider
              images={project.images}
              title={title}
              imageFit={project.imageFit}
              coverType={project.coverType}
            />
          </div>
        </section>

        <div className="grid gap-8 border-t border-border/70 pt-10 md:grid-cols-[minmax(0,1.4fr)_minmax(260px,0.6fr)] md:gap-16 md:pt-14">
          <div className="space-y-10">
            <section>
              <h2 className="section-kicker mb-3">{labels.overview}</h2>
              <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
                {details.overview}
              </p>
            </section>

            <section>
              <h2 className="section-kicker mb-3">{labels.approach}</h2>
              <p className="max-w-3xl text-base leading-relaxed text-foreground/85">
                {details.approach}
              </p>
            </section>

            <section>
              <h2 className="section-kicker mb-4">{labels.features}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {details.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-xl border border-border/70 bg-card/70 p-4 text-sm leading-relaxed text-foreground/85"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-border/70 bg-muted/40 p-5 md:p-6">
            <h2 className="section-kicker mb-5">{labels.stack}</h2>
            <div className="space-y-5">
              {stackGroups.map(({ key, icon: Icon }) => {
                const technologies = project.stack[key];
                if (!technologies.length) return null;

                return (
                  <div key={key}>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      {projectCopy.labels[key]}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <li
                          key={technology}
                          className="rounded-lg border border-border/70 bg-card px-2.5 py-1.5 text-xs text-foreground/85"
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {project.repoLinks.length > 0 && (
              <div className="mt-6 border-t border-border/70 pt-5">
                <h3 className="mb-3 text-sm font-semibold text-foreground">
                  {labels.repositories}
                </h3>
                <ul className="space-y-2">
                  {project.repoLinks.map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {repo.name}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
