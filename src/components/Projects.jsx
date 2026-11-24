import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { translations } from "../translations";
import { projectCatalog } from "../data/projects";
import ProjectCard from "./ProjectCard";
import LiveDemoModal from "./LiveDemoModal";

const INITIAL_PROJECT_COUNT = 3;

export default function Projects({ lang = "fr", onNavigate }) {
  const t = translations[lang]?.projects || translations.fr.projects;
  const [activeDemoProject, setActiveDemoProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const projectsList = projectCatalog.map((project, index) => ({
      ...project,
      githubUrl: project.repoLinks[0]?.url,
      title: t.items[index]?.title || `Projet ${index + 1}`,
      pitch: t.items[index]?.pitch || "",
    }));

  const visibleProjects = showAll
    ? projectsList
    : projectsList.slice(0, INITIAL_PROJECT_COUNT);

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* En-tête */}
        <div className="text-left mb-10">
          <div className="flex items-center gap-3">
            <span className="section-kicker">{t.title}</span>
            <span className="w-10 h-px bg-primary/70" />
          </div>
          <p className="text-muted-foreground max-w-2xl text-sm md:text-base mt-3 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Grille sur 4 colonnes pour des cartes plus compactes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              lang={lang}
              t={t}
              onOpenDemo={setActiveDemoProject}
              onOpenDetails={onNavigate}
            />
          ))}
        </div>

        {/* Bouton Voir plus / Voir moins */}
        {projectsList.length > INITIAL_PROJECT_COUNT && (
          <div className="mt-10 text-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAll(!showAll)}
              className="h-9 px-4 text-xs border-primary/30 hover:border-primary/85 bg-background/60 backdrop-blur-sm text-foreground gap-1.5 transition-all duration-300 hover:shadow-md hover:shadow-primary/10 rounded-lg"
            >
              <span>
                {showAll
                  ? lang === "fr"
                    ? "Voir moins"
                    : "Show less"
                  : lang === "fr"
                    ? `Voir plus (${projectsList.length - INITIAL_PROJECT_COUNT})`
                    : `Show more (${projectsList.length - INITIAL_PROJECT_COUNT})`}
              </span>
              {showAll ? (
                <ChevronUp className="w-3.5 h-3.5 text-primary" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-primary" />
              )}
            </Button>
          </div>
        )}
      </div>

      {/* Modal Démo */}
      <LiveDemoModal
        isOpen={!!activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
        demoUrl={activeDemoProject?.demoUrl}
        title={activeDemoProject?.title}
      />
    </section>
  );
}
