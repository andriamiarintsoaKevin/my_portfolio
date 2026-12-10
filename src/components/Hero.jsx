import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileDown, ArrowRight } from "lucide-react";
import { GithubIcon } from "./Icons";
import { translations } from "../translations";

// Composant pour l'effet typewriter sans saut de ligne/layout shift
function DynamicRole({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef(null);

  // Observer si l'élément est visible à l'écran
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRoleIndex(0);
    setDisplayText("");
    setIsDeleting(false);
  }, [roles]);

  useEffect(() => {
    // Ne rien exécuter si le composant n'est pas à l'écran
    if (!roles || roles.length === 0 || !isVisible) return;

    const currentRole = roles[roleIndex % roles.length];
    const finishedTyping = !isDeleting && displayText === currentRole;
    const speed = finishedTyping ? 1600 : isDeleting ? 38 : 65;

    const timer = setTimeout(() => {
      if (finishedTyping) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setDisplayText(
          currentRole.substring(0, displayText.length + (isDeleting ? -1 : 1)),
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, isVisible]);

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center gap-1 font-mono text-xs md:text-sm font-semibold text-primary min-h-5 whitespace-nowrap"
    >
      <span>{displayText}</span>
      <span className="w-1.5 h-3.5 bg-primary animate-pulse inline-block shrink-0" />
    </div>
  );
}

export default function Hero({ lang = "fr" }) {
  const t = translations[lang]?.hero || translations.fr.hero;

  return (
    <section
      id="hero"
      className="relative min-h-[86vh] flex items-center justify-center pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden"
    >
      {/* 1. Grille de fond subtile */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)]
      bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none"
      />

      {/* 2. Orbes lumineux dynamiques (Glow effects) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-110 md:h-110 bg-primary/15 rounded-full blur-[100px] pointer-events-none -z-10 animate-pulse duration-8000" />
      <div className="absolute top-1/3 left-1/4 w-52 h-52 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none -z-10" />

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col-reverse md:grid md:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="md:col-span-7 flex flex-col gap-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-primary font-mono text-xs md:text-sm font-semibold tracking-wide">
              {t.greeting}
            </span>
            <div className="w-10 h-0.5 bg-primary/80 rounded-full" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-foreground leading-[1.05] tracking-tight flex flex-col gap-1.5">
            {t.role}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-foreground via-primary/90 to-primary">
              {t.stack}
            </span>
          </h1>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
            {t.pitch}
          </p>

          {/* Liens d'action */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              render={<a href="#projects" />}
              size="default"
              className="h-11 px-5 text-sm bg-primary hover:bg-primary/90 text-primary-foreground gap-2 shadow-md shadow-primary/20 transition-all hover:shadow-primary/30 hover:-translate-y-0.5 rounded-xl"
            >
              {t.btnProjects} <ArrowRight className="w-3.5 h-3.5" />
            </Button>

            <Button
              render={
                <a
                  href={lang === "en" ? "/doc/cv_en.pdf" : "/doc/cv.pdf"}
                  download={
                    lang === "en"
                      ? "andriamiarintsoa_cv_en.pdf"
                      : "andriamiarintsoa_cv.pdf"
                  }
                />
              }
              variant="outline"
              size="default"
              className="h-11 px-5 text-sm border-border bg-card/60 hover:bg-accent hover:text-foreground text-foreground gap-2 transition-all hover:-translate-y-0.5 rounded-xl"
            >
              <FileDown className="w-3.5 h-3.5 text-primary" /> {t.btnCv}
            </Button>

            <div className="flex items-center gap-1.5 ml-auto md:ml-1">
              <Button
                render={
                  <a
                    href="https://github.com/andriamiarintsoaKevin"
                    target="_blank"
                    rel="noreferrer"
                    title="GitHub"
                  />
                }
                variant="ghost"
                size="icon"
                className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-accent rounded-full"
              >
                <GithubIcon className="w-4 h-4" />
              </Button>

              {/* <Button
                render={<a href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn" />}
                variant="ghost"
                size="icon"
                className="w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-accent rounded-full"
              >
                <LinkedinIcon className="w-4 h-4" />
              </Button> */}
            </div>
          </div>
        </motion.div>

        {/* 2. Photo + Nom + Titres animés */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-5 flex flex-col justify-center items-center gap-6 relative"
        >
          <div className="relative flex justify-center items-center">
            {/* Halo animé */}
            <motion.div
              animate={{ scale: [1, 1.035, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-60 h-60 md:w-76 md:h-76 rounded-full border border-primary/30 bg-primary/5 blur-xs shadow-xl shadow-primary/20"
            />

            {/* Avatar Container */}
            <div className="relative z-10 w-52 h-52 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-primary/50 bg-card shadow-xl shadow-primary/10">
              <img
                src={"img/me.jpeg"}
                alt="Tsilavina Kevin ANDRIAMIARINTSOA"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Nom & Prénom + Rôle animé */}
          <div className="z-10 flex flex-col items-center gap-2 text-center">
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-foreground">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-primary/70">
                ANDRIAMIARINTSOA{" "}
              </span>
              Tsilavina Kevin
            </h2>

            <div className="flex items-center justify-center min-h-8 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 dark:bg-primary/10 backdrop-blur-sm shadow-xs">
              <DynamicRole roles={t.roles} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
