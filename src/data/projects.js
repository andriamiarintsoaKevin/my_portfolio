export const projectCatalog = [
  {
    slug: "application-recensement",
    type: "internship",
    status: "completed",
    coverType: "census",
    images: [
      "/img/prj1_1.png",
      "/img/prj1_2.png",
      "/img/prj1_3.png",
      "/img/prj1_4.png",
    ],
    stack: {
      front: ["React", "Inertia.js"],
      back: ["Laravel", "PHP", "Gemini API"],
      db: ["MySQL"],
    },
    repoLinks: [],
    demoUrl: null,
  },
  {
    slug: "planify",
    type: "personal",
    status: "completed",
    coverType: "planning",
    images: [
      "/img/planify_1.webp",
      "/img/planify_2.webp",
      "/img/planify_3.webp",
    ],
    stack: {
      front: ["Flutter", "Dart"],
      back: ["Supabase Auth", "Cloud sync"],
      db: ["SQLite"],
    },
    repoLinks: [
      {
        name: "planify",
        url: "https://github.com/andriamiarintsoaKevin/planify",
      },
    ],
    demoUrl: null,
  },
  {
    slug: "horizon-voyages",
    type: "personal",
    status: "completed",
    coverType: "travel",
    images: ["/img/horizon_1.png", "/img/horizon_2.png", "/img/horizon_3.png"],
    stack: {
      front: ["React", "TypeScript", "React Router", "Tailwind CSS"],
      back: [],
      db: [],
    },
    repoLinks: [
      {
        name: "agence-voyage",
        url: "https://github.com/andriamiarintsoaKevin/agence-voyage",
      },
    ],
    demoUrl: "https://horizonagence-zeta.vercel.app/",
  },
  {
    slug: "omnistock",
    type: "personal",
    status: "in-progress",
    images: ["/img/prj4_1.png", "/img/prj4_2.png"],
    imageFit: "contain",
    stack: {
      front: ["React Native", "Expo", "TypeScript"],
      back: ["FastAPI", "Python"],
      db: ["PostgreSQL"],
    },
    repoLinks: [
      {
        name: "frontend-native",
        url: "https://github.com/andriamiarintsoaKevin/frontend-native",
      },
      {
        name: "Api_Tolotra",
        url: "https://github.com/andriamiarintsoaKevin/Api_Tolotra",
      },
    ],
    demoUrl: null,
  },
  {
    slug: "bulletin-academique",
    type: "academic",
    status: "completed",
    images: ["/img/prj2_1.png", "/img/prj2_2.png", "/img/prj2_3.png"],
    stack: {
      front: ["Laravel Blade", "Bootstrap"],
      back: ["Laravel 12", "PHP"],
      db: ["MySQL", "MariaDB", "SQLite"],
    },
    repoLinks: [
      {
        name: "Laravel_bulletin_projetAcademique",
        url: "https://github.com/andriamiarintsoaKevin/Laravel_bulletin_projetAcademique",
      },
    ],
    demoUrl: null,
  },
  {
    slug: "portfolio-personnel",
    type: "personal",
    status: "completed",
    images: ["/img/portfolio_1.png", "/img/portfolio_2.png"],
    stack: {
      front: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      back: [],
      db: [],
    },
    repoLinks: [
      {
        name: "my_portfolio",
        url: "https://github.com/andriamiarintsoaKevin/my_portfolio",
      },
    ],
    demoUrl: "https://kevin-andriamiarintsoatsilavina.vercel.app/",
  },
];
