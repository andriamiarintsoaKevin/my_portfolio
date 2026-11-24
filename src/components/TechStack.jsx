import { motion } from "framer-motion";
import { Database, Monitor, Server, Smartphone, Terminal } from "lucide-react";
import { translations } from "../translations";

const categories = [
  {
    icon: Monitor,
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Sass", "Bootstrap"],
  },
  {
    icon: Server,
    skills: [
      "PHP",
      "Laravel",
      "Python",
      "Django",
      "Inertia.js",
      "Odoo",
      "XML",
      "Gemini API",
    ],
  },
  {
    icon: Smartphone,
    skills: ["Flutter", "Dart", "React Native", "Supabase"],
  },
  {
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "R", "Power BI", "SQL query optimization"],
  },
  {
    icon: Terminal,
    skills: [
      "Git / GitHub",
      "Docker",
      "n8n",
      "UML",
      "Functional testing",
      "Microsoft Project",
      "Microsoft Office",
    ],
  },
];

const localizedSkills = {
  fr: {
    "SQL query optimization": "Optimisation SQL",
    "Functional testing": "Tests fonctionnels",
  },
  mlg: {
    "SQL query optimization": "Fanatsarana ny fangatahana SQL",
    "Functional testing": "Fitsapana miasa",
  },
};

export default function TechStack({ lang = "fr" }) {
  const t = translations[lang]?.techStack || translations.fr.techStack;

  return (
    <section
      id="stack"
      className="py-20 md:py-28 bg-muted/30 border-y border-border/60 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mb-10"
        >
          <div className="flex items-center gap-3">
            <span className="section-kicker">{t.title}</span>
            <span className="w-10 h-px bg-primary/70" />
          </div>
          <p className="text-muted-foreground text-sm md:text-base mt-3 leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.skills[0]}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: "easeOut",
                }}
                className="rounded-2xl border border-border/70 bg-card/80 p-5 md:p-6 shadow-sm transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-foreground">
                    {t.categories[index]?.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={t.categories[index]?.title}>
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border/70 bg-muted/50 px-2.5 py-1.5 text-xs font-medium text-foreground/85"
                    >
                      {localizedSkills[lang]?.[skill] || skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
