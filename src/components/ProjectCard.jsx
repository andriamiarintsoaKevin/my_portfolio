import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Server,
  Database,
  GraduationCap,
  Briefcase,
  FolderGit2,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import ProjectImageSlider from "./ui/ProjectImageSlider";

export default function ProjectCard({
  project,
  index,
  lang,
  t,
  onOpenDemo,
  onOpenDetails,
}) {
  const isInProgress = project.status === "in-progress";

  const getBadgeInfo = (type) => {
    switch (type) {
      case "academic":
        return {
          label: lang === "fr" ? "Académique" : "Academic",
          icon: GraduationCap,
          style: "bg-blue-600/90 text-white border-blue-400/30 shadow-blue-950/30",
        };
      case "internship":
        return {
          label: lang === "fr" ? "Stage" : "Internship",
          icon: Briefcase,
          style: "bg-amber-600/90 text-white border-amber-400/30 shadow-amber-950/30",
        };
      default:
        return {
          label: lang === "fr" ? "Personnel" : "Personal",
          icon: FolderGit2,
          style: "bg-emerald-600/90 text-white border-emerald-400/30 shadow-emerald-950/30",
        };
    }
  };

  const badge = getBadgeInfo(project.type);
  const BadgeIcon = badge.icon;
  const detailsHref = `/projects/${project.slug}`;

  const handleOpenDetails = (event) => {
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
    onOpenDetails(detailsHref);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="bg-card/80 border border-border/70 backdrop-blur-md text-card-foreground
       overflow-hidden h-full flex flex-col hover:border-primary/50 hover:shadow-xl 
       hover:shadow-primary/10 transition-all duration-300 group">

        {/* Section Image & Badges d'état */}
        <div className="relative">
          <ProjectImageSlider
            images={project.images}
            title={project.title}
            imageFit={project.imageFit}
            coverType={project.coverType}
          />

          {isInProgress && (
            <div className="absolute top-8.5 left-2.5 z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/90 text-slate-950 border border-amber-300 shadow-md backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-900 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-slate-900"></span>
                </span>
                {lang === "fr" ? "En cours" : "In Progress"}
              </span>
            </div>
          )}

          <div className="absolute right-2.5 z-10 pointer-events-none">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border shadow-md ${badge.style}`}>
              <BadgeIcon className="w-3 h-3 shrink-0" />
              {badge.label}
            </span>
          </div>
        </div>

        {/* Contenu principal */}
        <CardContent className="p-5 flex-1 flex flex-col gap-4">
          <div className="space-y-1.5">
            <h2 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              <a href={detailsHref} onClick={handleOpenDetails}>
              {project.title}
              </a>
            </h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {project.pitch}
            </p>
          </div>

          {/* Section Stacks Techniques avec des pilules Tailwind personnalisées */}
          <div className="flex flex-col gap-2.5 mt-auto pt-3 border-t border-border/60">
            {project.stack?.front?.length > 0 && (
              <div className="flex items-start gap-2">
                <Layers className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground font-semibold mr-0.5">
                    {t.labels.front}:
                  </span>
                  {project.stack.front.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-muted/80 text-foreground/80 border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.stack?.back?.length > 0 && (
              <div className="flex items-start gap-2">
                <Server className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground font-semibold mr-0.5">
                    {t.labels.back}:
                  </span>
                  {project.stack.back.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-muted/80 text-foreground/80 border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.stack?.db?.length > 0 && (
              <div className="flex items-start gap-2">
                <Database className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-muted-foreground font-semibold mr-0.5">
                    {t.labels.db}:
                  </span>
                  {project.stack.db.map((tech, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-medium bg-muted/80 text-foreground/80 border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>

        {/* Pied de carte / Liens */}
        <CardFooter className="p-5 pt-0 flex gap-2">
          {project.githubUrl && (
            <Button
              render={
                <a href={project.githubUrl} target="_blank" rel="noreferrer" />
              }
              variant="outline"
              size="sm"
              className="flex-1 h-8 text-xs border-border/80 bg-background/50 hover:bg-muted hover:border-primary/40 text-foreground gap-1.5 rounded-lg"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span className="font-medium">{t.labels.code}</span>
            </Button>
          )}

          {project.demoUrl && (
            <Button
              onClick={() => onOpenDemo(project)}
              size="sm"
              className="flex-1 h-8 text-xs bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5 rounded-lg"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="font-medium">{t.labels.demo}</span>
            </Button>
          )}

          <Button
            render={<a href={detailsHref} />}
            onClick={handleOpenDetails}
            variant="secondary"
            size="sm"
            className="flex-1 h-8 text-xs gap-1.5 rounded-lg"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span className="font-medium">{t.labels.details}</span>
          </Button>
        </CardFooter>

      </Card>
    </motion.div>
  );
}
