import { useState, useEffect } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Contact from "./components/Contact";
import ScrollToTop from "./components/ScrollToTop";
import Academic from "./components/Academic";
import Footer from "./components/Footer";
import Preloader from "./components/Preloader";
import ProjectDetail from "./components/ProjectDetail";
import { projectCatalog } from "./data/projects";
import { translations } from "./translations";

export default function App() {
  const [lang, setLang] = useState(() =>
    localStorage.getItem("portfolio-language") === "en" ? "en" : "fr"
  );
  const [isLoading, setIsLoading] = useState(true);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const isProjectPage = currentPath.startsWith("/projects/");
  const project = projectCatalog.find(
    (item) => currentPath === `/projects/${item.slug}`
  );
  const projectIndex = projectCatalog.findIndex(
    (item) => item.slug === project?.slug
  );
  const projectCopy = translations[lang].projects.items[projectIndex];
  const selectedProject = project ? { ...project, ...projectCopy } : null;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 650);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("portfolio-language", lang);
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (path) => {
    const target = new URL(path, window.location.origin);
    window.history.pushState(null, "", target);
    setPathname(target.pathname);

    if (target.hash) {
      requestAnimationFrame(() => {
        document
          .getElementById(target.hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Écran de chargement professionnel avec animation de sortie */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground transition-colors duration-300 relative"
      >
        <Navbar lang={lang} setLang={setLang} isProjectPage={isProjectPage} />
        {selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            lang={lang}
            onNavigate={navigate}
          />
        ) : isProjectPage ? (
          <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-start justify-center gap-5 px-6 pt-24">
            <h1 className="text-4xl font-bold">
              {lang === "fr" ? "Projet introuvable" : "Project not found"}
            </h1>
            <a
              href="/#projects"
              onClick={(event) => {
                event.preventDefault();
                navigate("/#projects");
              }}
              className="text-primary hover:underline"
            >
              {lang === "fr" ? "Retour aux projets" : "Back to projects"}
            </a>
          </main>
        ) : (
          <main>
            <Hero lang={lang} />
            <Projects lang={lang} onNavigate={navigate} />
            <div className="bg-muted/30">
              <About lang={lang} />
            </div>
            <TechStack lang={lang} />
            <Academic lang={lang} />
            <Contact lang={lang} />
          </main>
        )}

        <Footer lang={lang} isProjectPage={isProjectPage} />
        <ScrollToTop />
      </motion.div>
    </MotionConfig>
  );
}
