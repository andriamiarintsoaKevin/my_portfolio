export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      projects: "Projets",
      stack: "Compétences",
      about: "À propos",
      contact: "Contact",
      btnContact: "Me contacter",
      academic: "Parcours",
    },
    hero: {
      greeting: "Bonjour, je suis Kevin",
      role: "Développeur",
      stack: "Full-Stack & Data",
      pitch:
        "Je développe des applications web et mobiles performantes, ainsi que des solutions orientées données. De l’architecture des bases de données à l’analyse et à la visualisation avec Power BI, je transforme vos besoins en outils utiles et fiables.",
      btnProjects: "Découvrir mes projets",
      btnCv: "Télécharger mon CV",
      roles: [
        "Développeur Full-Stack & Data",
        "Développeur Data & BI",
        "Architecte Bases de Données",
        "Concepteur d'Applications",
        "Analyste Développeur",
      ],
    },
    about: {
      badge: "Culture & Profil",
      title: "À propos de moi",
      paragraph1:
        "Titulaire d'une Licence en Informatique, je développe des applications web et mobiles et m'intéresse à l'analyse et à la visualisation des données. J'aime résoudre des problèmes concrets avec des solutions numériques utiles.",
      paragraph2:
        "Pour moi, le développement va bien au-delà du code. Il s'agit d'abord de comprendre les besoins réels, de communiquer de manière fluide avec l'équipe et d'architecturer des solutions pérennes, véritablement pensées pour l'utilisateur final.",
      experience: {
        eyebrow: "Expérience récente",
        role: "Stagiaire développeur Full Stack",
        organization: "Ministère du Travail, de l’Emploi et de la Fonction Publique",
        period: "Nov. 2025 – févr. 2026",
        summary:
          "Développement d’une application de recensement avec Laravel, Inertia.js, React et MySQL, incluant la gestion des rôles et un assistant IA.",
      },
      highlights: [
        {
          title: "Autonomie & Rigueur",
          desc: "Je pilote les projets de A à Z, depuis la conception architecturale jusqu'au déploiement en production.",
        },
        {
          title: "Esprit d'Équipe",
          desc: "Je privilégie une communication fluide et une collaboration transparente au sein d'équipes pluridisciplinaires.",
        },
        {
          title: "Veille Technologique",
          desc: "J'explore constamment de nouveaux outils pour intégrer les meilleures pratiques du marché à mon travail.",
        },
      ],
      languagesTitle: "Compétences Linguistiques",
      JeParle: "Langues parlées",
      languages: [
        { name: "Malagasy", level: "Langue maternelle" },
        { name: "Français", level: "Maîtrise professionnelle" },
        { name: "Anglais", level: "Compréhension technique" },
      ],
      stats: [
        { value: "M1", label: "Master en informatique en cours" },
        { value: "2025–26", label: "Stage développeur Full Stack" },
        { value: "Web · Mobile · Data", label: "Domaines de développement" },
      ],
    },
    contact: {
      title: "Prenons Contact",
      subtitle:
        "Vous avez un projet ambitieux, une idée de collaboration ou une opportunité professionnelle ? Discutons-en !",
      coordinatesTitle: "Coordonnées",
      emailLabel: "Email professionnel",
      locationLabel: "Localisation",
      locationValue: "Antananarivo, Madagascar",
      namePlaceholder: "Votre nom complet",
      emailPlaceholder: "Votre adresse email",
      messagePlaceholder:
        "Parlez-moi un peu de votre projet ou de votre demande...",
      sendBtn: "Envoyer le message",
    },
    projects: {
      title: "Projets Récents",
      subtitle:
        "Voici une sélection de mes réalisations professionnelles et académiques, illustrant mon savoir-faire technique.",
      labels: {
        front: "Frontend",
        back: "Backend",
        db: "Base de données",
        code: "Code source",
        demo: "Démo",
        details: "Découvrir",
      },
      detailLabels: {
        back: "Retour aux projets",
        overview: "Présentation",
        approach: "Conception",
        features: "Fonctionnalités principales",
        stack: "Technologies",
        repositories: "Dépôts GitHub",
        liveDemo: "Voir le site",
      },
      details: {
        "application-recensement": {
          category: "Application web · Stage",
          overview:
            "Application de recensement réalisée durant mon stage, avec des interfaces adaptées aux rôles des utilisateurs et un assistant IA pour le signalement d’incidents.",
          approach:
            "J’ai conçu l’architecture de la base de données et modélisé le système en UML. L’application utilise Laravel, Inertia.js, React et MySQL ; j’ai également optimisé les requêtes SQL et effectué des tests fonctionnels.",
          features: [
            "Authentification et gestion des accès par rôle.",
            "Interfaces adaptées aux différents profils utilisateurs.",
            "Assistant Gemini pour le signalement d’incidents.",
            "Modélisation UML, optimisation SQL et tests fonctionnels.",
          ],
          sourceNote:
            "Projet réalisé durant mon stage ; le dépôt source est privé et n’est pas publié.",
        },
        planify: {
          category: "Application mobile · Productivité",
          overview:
            "Planify aide à capturer les tâches du quotidien, à construire un planning réaliste et à le valider. L’application fonctionne d’abord en local, avec une synchronisation Supabase facultative.",
          approach:
            "Le moteur de planification trie les tâches de façon déterministe selon leur échéance, leur priorité et leur durée. Les données restent disponibles hors ligne dans SQLite.",
          features: [
            "Inbox, vues Aujourd’hui et Calendrier, et réglages.",
            "Prévisualisation, validation et annulation du planning.",
            "Déplacement des tâches dans le calendrier et rappels facultatifs.",
            "Connexion et synchronisation Supabase facultatives.",
          ],
        },
        "horizon-voyages": {
          category: "Site web · Tourisme",
          overview:
            "Site vitrine responsive pour Horizon Voyages, une agence de voyage sur mesure. Il présente les destinations, les offres et l’agence, puis permet de prendre contact.",
          approach:
            "L’interface associe React et TypeScript à une navigation par routes et à Tailwind CSS pour organiser les différentes pages et garder une expérience cohérente sur mobile comme sur ordinateur.",
          features: [
            "Présentation des destinations et des offres de voyage.",
            "Pages dédiées à l’agence et à ses services.",
            "Formulaire de contact pour les demandes de devis.",
            "Navigation responsive avec React Router.",
          ],
        },
        omnistock: {
          category: "Application mobile · Gestion de stock",
          overview:
            "OmniStock est une application mobile de gestion de stock accompagnée d’une API dédiée. Le tableau de bord regroupe les indicateurs d’inventaire et les actions quotidiennes.",
          approach:
            "Le client Expo/React Native communique avec une API REST FastAPI. Les dépôts sont séparés entre l’application mobile et le backend, afin de garder chaque partie indépendante.",
          features: [
            "Consultation et gestion des produits et catégories.",
            "Suivi de l’historique des mouvements de stock.",
            "Scanner de codes-barres intégré à l’application mobile.",
            "Tableau de bord et authentification.",
          ],
        },
        "bulletin-academique": {
          category: "Application web · Projet académique",
          overview:
            "Application Laravel de gestion des notes et de génération de bulletins scolaires. Elle centralise les données des élèves, des classes, des matières et des résultats.",
          approach:
            "Le projet organise les données scolaires dans une application web et génère les bulletins au format PDF. Le dépôt décrit Laravel 12 et la prise en charge de MySQL, MariaDB ou SQLite.",
          features: [
            "Gestion des élèves, classes et matières.",
            "Configuration des coefficients et saisie des notes.",
            "Ajout d’appréciations et génération de bulletins PDF.",
            "Tableau de bord avec statistiques et graphiques.",
          ],
        },
        "portfolio-personnel": {
          category: "Site web · Portfolio",
          overview:
            "Portfolio personnel bilingue qui présente mes projets, mon parcours, mes compétences et mes coordonnées, avec des liens vers les dépôts publics.",
          approach:
            "L’interface est construite avec React et Vite, stylée avec Tailwind CSS et animée avec Framer Motion. Les pages de projet détaillent les objectifs, les choix techniques et les fonctionnalités.",
          features: [
            "Contenu en français et en anglais.",
            "Pages de présentation détaillées pour les projets.",
            "Thème clair/sombre et navigation responsive.",
            "Téléchargement du CV selon la langue sélectionnée.",
          ],
        },
      },
      items: [
        {
          title: "Application de recensement",
          pitch:
            "Application web de recensement réalisée en stage, avec gestion des rôles et assistant IA.",
        },
        {
          title: "Planify",
          pitch:
            "Application Flutter de planification quotidienne, utilisable hors ligne avec synchronisation Supabase facultative.",
        },
        {
          title: "Horizon Voyages",
          pitch:
            "Site responsive d’agence de voyage présentant destinations, offres, services et formulaire de contact.",
        },
        {
          title: "OmniStock",
          pitch:
            "Application mobile de gestion de stock avec scanner de codes-barres et API REST FastAPI.",
        },
        {
          title: "Bulletin académique",
          pitch:
            "Application Laravel de gestion des élèves, des notes et de génération de bulletins PDF.",
        },
        {
          title: "Portfolio personnel",
          pitch:
            "Portfolio bilingue présentant mes projets et mon parcours, avec une page détaillée pour chaque projet.",
        },
      ],
    },
    techStack: {
      title: "Compétences & outils",
      subtitle:
        "Un aperçu des technologies utilisées pendant mes projets, ma formation et mon expérience professionnelle.",
      categories: [
        { title: "Front-end" },
        { title: "Back-end & API" },
        { title: "Mobile" },
        { title: "Data & BI" },
        { title: "Outils & méthodes" },
      ],
    },
    academic: {
      title: "Formation & Diplômes",
      subtitle:
        "Un aperçu de mon parcours académique et des compétences clés développées.",
      labels: {
        inProgress: "En cours",
        completed: "Obtenu",
        skills: "Compétences clés",
      },
      items: [
        {
          degree: "Master 1 en Informatique",
          institution: "IS-INFO (Institut Supérieur d'Informatique)",
          location: "Ampasamadinika, Antananarivo",
          period: "Présent",
          status: "in-progress",
          description:
            "Poursuite d'études supérieures en informatique, avec un approfondissement en ingénierie logicielle et architectures système.",
          skills: [
            "Architecture logicielle & Microservices",
            "Sécurité logicielle & DevSecOps",
            "Analyse de code & Refactoring avancé",
            "Ingénierie des exigences & Architecture système",
          ],
        },
        {
          degree: "Licence Professionnelle en Informatique",
          institution: "IS-INFO (Institut Supérieur d'Informatique)",
          location: "Ampasamadinika, Antananarivo",
          period: "2023 - 2026",
          status: "completed",
          description: "Obtenue avec la mention Très Bien.",
          skills: [
            "Développement web et mobile",
            "Conception orientée objet & Design Patterns",
            "Modélisation UML",
            "Bases de données SQL",
            "Gestion de projet",
            "Initiation aux méthodes Agiles",
          ],
        },
        {
          degree: "Baccalauréat Série D",
          institution: "LMA (Lycée Moderne Ampefiloha)",
          location: "Antananarivo, Madagascar",
          period: "2021",
          status: "completed",
          description: "Obtenu avec la mention Assez Bien.",
          skills: [],
        },
      ],
    },
    footer: {
      description:
        "Développeur Full-Stack & Data, je crée des applications web et mobiles et des outils qui rendent les données utiles.",
      available: "Ouvert à de nouvelles opportunités",
      navTitle: "Navigation rapide",
      connectTitle: "Restons en contact",
      connectText:
        "Vous souhaitez concrétiser une idée ou renforcer votre équipe ? N'hésitez pas à me contacter.",
      rights: "Tous droits réservés.",
      builtWith: "Conçu avec",
      nav: {
        home: "Accueil",
        projects: "Projets",
        skills: "Compétences",
        about: "À propos",
        academic: "Parcours",
      },
    },
  },

  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      stack: "Skills",
      about: "About",
      contact: "Contact",
      btnContact: "Get in touch",
      academic: "Education",
    },
    hero: {
      greeting: "Hi, I'm Kevin",
      role: "Full-Stack & Data",
      stack: "Developer",
      pitch:
        "I build high-performance web and mobile applications, along with data-driven solutions. From database architecture to analysis and visualization with Power BI, I turn your needs into practical, reliable tools.",
      btnProjects: "Explore my work",
      btnCv: "Download CV",
      roles: [
        "Full-Stack & Data Developer",
        "Data & BI Developer",
        "Database Architect",
        "Application Designer",
        "Software Analyst",
      ],
    },
    about: {
      badge: "Culture & Mindset",
      title: "About Me",
      paragraph1:
        "With a Bachelor's degree in Computer Science, I build web and mobile applications and work with data analysis and visualization. I enjoy solving practical problems with useful digital solutions.",
      paragraph2:
        "To me, software development is about much more than writing code. It starts with truly understanding real needs, communicating smoothly with the team, and engineering sustainable solutions designed for the end user.",
      experience: {
        eyebrow: "Recent experience",
        role: "Full Stack Developer Intern",
        organization: "Ministry of Labor, Employment and Public Service",
        period: "Nov 2025 – Feb 2026",
        summary:
          "Built a census application with Laravel, Inertia.js, React, and MySQL, including role-based access and an AI assistant.",
      },
      highlights: [
        {
          title: "Ownership & Rigor",
          desc: "I manage projects end-to-end, from architectural concepts to production deployment.",
        },
        {
          title: "Team Player",
          desc: "I value clear communication and transparent collaboration within cross-functional teams.",
        },
        {
          title: "Continuous Learning",
          desc: "I regularly explore new tools to bring modern industry standards into my workflow.",
        },
      ],
      languagesTitle: "Language Skills",
      JeParle: "Languages Spoken",
      languages: [
        { name: "Malagasy", level: "Native speaker" },
        { name: "French", level: "Professional proficiency" },
        { name: "English", level: "Technical proficiency" },
      ],
      stats: [
        { value: "M1", label: "Master's in Computer Science (ongoing)" },
        { value: "2025–26", label: "Full Stack Developer internship" },
        { value: "Web · Mobile · Data", label: "Development areas" },
      ],
    },
    contact: {
      title: "Let's Connect",
      subtitle:
        "Have an ambitious project, a partnership idea, or a professional opportunity? Let's talk!",
      coordinatesTitle: "Contact Details",
      emailLabel: "Professional Email",
      locationLabel: "Location",
      locationValue: "Antananarivo, Madagascar",
      namePlaceholder: "Your full name",
      emailPlaceholder: "Your email address",
      messagePlaceholder: "Tell me a bit about your project or request...",
      sendBtn: "Send message",
    },
    projects: {
      title: "Featured Projects",
      subtitle:
        "A selection of my professional and academic work, highlighting my technical experience.",
      labels: {
        front: "Frontend",
        back: "Backend",
        db: "Database",
        code: "Source code",
        demo: "Live demo",
        details: "Explore",
      },
      detailLabels: {
        back: "Back to projects",
        overview: "Overview",
        approach: "Approach",
        features: "Key features",
        stack: "Technologies",
        repositories: "GitHub repositories",
        liveDemo: "Visit live site",
      },
      details: {
        "application-recensement": {
          category: "Web application · Internship",
          overview:
            "A census application built during my internship, with role-specific user interfaces and an AI assistant for incident reporting.",
          approach:
            "I designed the database architecture and modeled the system with UML. The application uses Laravel, Inertia.js, React, and MySQL; I also optimized SQL queries and performed functional testing.",
          features: [
            "Authentication and role-based access control.",
            "Interfaces tailored to different user roles.",
            "Gemini assistant for incident reporting.",
            "UML modeling, SQL optimization, and functional testing.",
          ],
          sourceNote:
            "Built during my internship; the source repository is private and not publicly available.",
        },
        planify: {
          category: "Mobile app · Productivity",
          overview:
            "Planify helps capture everyday tasks, build a realistic schedule, and confirm the plan. It works locally first, with optional Supabase synchronization.",
          approach:
            "The planning engine deterministically sorts tasks by deadline, priority, and duration. Data stays available offline in SQLite.",
          features: [
            "Inbox, Today and Calendar views, plus settings.",
            "Preview, confirm, and undo a generated schedule.",
            "Move tasks in the calendar and set optional reminders.",
            "Optional Supabase sign-in and synchronization.",
          ],
        },
        "horizon-voyages": {
          category: "Website · Travel",
          overview:
            "A responsive showcase website for Horizon Voyages, a bespoke travel agency. It presents destinations, offers, and the agency, with a way to get in touch.",
          approach:
            "The interface combines React and TypeScript with route-based navigation and Tailwind CSS to organize pages and provide a consistent mobile and desktop experience.",
          features: [
            "Destination and travel offer pages.",
            "Dedicated pages for the agency and its services.",
            "A contact form for quote requests.",
            "Responsive navigation powered by React Router.",
          ],
        },
        omnistock: {
          category: "Mobile app · Inventory management",
          overview:
            "OmniStock is a mobile inventory management app paired with a dedicated API. Its dashboard brings inventory indicators and everyday actions together.",
          approach:
            "The Expo/React Native client communicates with a FastAPI REST API. The mobile app and backend live in separate repositories and can be developed independently.",
          features: [
            "Browse and manage products and categories.",
            "Review stock movement history.",
            "Scan barcodes from the mobile app.",
            "Dashboard and authentication.",
          ],
        },
        "bulletin-academique": {
          category: "Web application · Academic project",
          overview:
            "A Laravel application for managing grades and generating school report cards. It brings student, class, subject, and result records together.",
          approach:
            "The project organizes school data in a web application and generates PDF report cards. The repository documents Laravel 12 and support for MySQL, MariaDB, or SQLite.",
          features: [
            "Manage students, classes, and subjects.",
            "Configure subject coefficients and enter grades.",
            "Add feedback and generate PDF report cards.",
            "Dashboard with key statistics and charts.",
          ],
        },
        "portfolio-personnel": {
          category: "Website · Portfolio",
          overview:
            "A bilingual personal portfolio featuring my projects, education, skills, and contact details, with links to public repositories.",
          approach:
            "Built with React and Vite, styled with Tailwind CSS, and animated with Framer Motion. Dedicated project pages explain goals, technical choices, and features.",
          features: [
            "French and English content.",
            "A detailed page for each project.",
            "Light/dark theme and responsive navigation.",
            "CV download matching the selected language.",
          ],
        },
      },
      items: [
        {
          title: "Census Application",
          pitch:
            "Census web application built during my internship, with role-based access and an AI assistant.",
        },
        {
          title: "Planify",
          pitch:
            "A Flutter daily planning app that works offline, with optional Supabase synchronization.",
        },
        {
          title: "Horizon Voyages",
          pitch:
            "Responsive travel agency website showcasing destinations, offers, services, and a contact form.",
        },
        {
          title: "OmniStock",
          pitch:
            "Mobile inventory management app with barcode scanning and a FastAPI REST backend.",
        },
        {
          title: "Academic Report Cards",
          pitch:
            "Laravel app for managing students and grades and generating PDF report cards.",
        },
        {
          title: "Personal Portfolio",
          pitch:
            "A bilingual portfolio of my work and experience, with a dedicated page for each project.",
        },
      ],
    },
    techStack: {
      title: "Skills & tools",
      subtitle:
        "Technologies used across my projects, education, and professional experience.",
      categories: [
        { title: "Front-end" },
        { title: "Back-end & APIs" },
        { title: "Mobile" },
        { title: "Data & BI" },
        { title: "Tools & methods" },
      ],
    },
    academic: {
      title: "Education & Qualifications",
      subtitle: "An overview of my academic background and key competencies.",
      labels: {
        inProgress: "In progress",
        completed: "Graduated",
        skills: "Key competencies",
      },
      items: [
        {
          degree: "Master 1 in Computer Science",
          institution: "IS-INFO (Higher Institute of Computer Science)",
          location: "Ampasamadinika, Antananarivo",
          period: "Present",
          status: "in-progress",
          description:
            "Pursuing advanced studies in computer science, focusing on software engineering and system architecture.",
          skills: [
            "Software & Microservices Architecture",
            "Software Security & DevSecOps",
            "Code Analysis & Advanced Refactoring",
            "Requirements Engineering & System Architecture",
          ],
        },
        {
          degree: "Bachelor's Degree in Computer Science",
          institution: "IS-INFO (Higher Institute of Computer Science)",
          location: "Ampasamadinika, Antananarivo",
          period: "2023 - 2026",
          status: "completed",
          description: "Graduated with High Honors.",
          skills: [
            "Web and Mobile Development",
            "Object-Oriented Design & Design Patterns",
            "UML Modeling",
            "SQL Databases",
            "Project Management",
            "Introduction to Agile Methodologies",
          ],
        },
        {
          degree: "High School Diploma",
          institution: "LMA (Lycée Moderne Ampefiloha)",
          location: "Antananarivo, Madagascar",
          period: "2021",
          status: "completed",
          description: "Graduated with Honors.",
          skills: [],
        },
      ],
    },
    footer: {
      description:
        "Full-Stack & Data Developer creating web and mobile applications and turning data into useful insights.",
      available: "Open to new opportunities",
      navTitle: "Quick Links",
      connectTitle: "Let's stay in touch",
      connectText:
        "Looking to build a project or strengthen your dev team? Feel free to write to me.",
      rights: "All rights reserved.",
      builtWith: "Built with",
      nav: {
        home: "Home",
        projects: "Projects",
        skills: "Skills",
        about: "About",
        academic: "Education",
      },
    },
  },

  mlg: {
    nav: {
      home: "Fandraisana",
      projects: "Tetikasa",
      stack: "Fahaizana",
      about: "Momba ahy",
      contact: "Fifandraisana",
      btnContact: "Hifandray amiko",
      academic: "Fianarana",
    },
    hero: {
      greeting: "Miarahaba, Kevin aho",
      role: "Mpamolavola",
      stack: "Full-Stack & Data",
      pitch:
        "Mamorona fampiharana web sy finday mahomby mifanaraka amin'ny filàna aho, sady manova ny angon-drakitra ho fanadihadiana sy fanapahan-kevitra. Manomboka amin'ny famolavolana tahiry ka hatramin'ny famakafakana sy fampisehoana amin'ny Power BI, mamorona vahaolana azo ampiharina sy azo itokisana aho.",
      btnProjects: "Hijery ireo asako",
      btnCv: "Haka ny CV-ko",
      roles: [
        "Mpamolavola Full-Stack & Data",
        "Mpamolavola Data & BI",
        "Arsitekta Angon-drakitra",
        "Mpamorona Fampiharana",
        "Mpanadihady sy Mpamolavola",
      ],
    },
    about: {
      badge: "Kolontsaina & Mombamomba",
      title: "Momba ahy",
      paragraph1:
        "Manana Licence amin'ny Informatika aho, mamorona fampiharana web sy finday, ary miasa amin'ny famakafakana sy fampisehoana angon-drakitra. Tiako ny mamaha olana azo tsapain-tanana amin'ny vahaolana nomerika ilaina.",
      paragraph2:
        "Amiko, ny fampandrosoana rindrambaiko dia mihoatra lavitra noho ny fanoratana kaody. Izany dia mikasika indrindra ny fahatakarana ny filàn'ny mpanjifa, ny fifandraisana mazava amin'ny ekipa, ary ny famoronana vahaolana maharitra namboarina ho an'ny mpampiasa farany.",
      experience: {
        eyebrow: "Traikefa farany",
        role: "Mpianatra mpamorona Full Stack",
        organization: "Minisitry ny Asa, ny Fampananana ary ny Asam-panjakana",
        period: "Nov. 2025 – Feb. 2026",
        summary:
          "Fampandrosoana fampiharana fanisam-bahoaka tamin'ny Laravel, Inertia.js, React ary MySQL, misy fitantanana andraikitra sy mpanampy IA.",
      },
      highlights: [
        {
          title: "Mahaleotena & Marim-pototra",
          desc: "Mitarika ny tetikasa A hatramin'ny Z aho, manomboka amin'ny famolavolana ka hatramin'ny fametrahana azy amin'ny fampiasana mivantana.",
        },
        {
          title: "Fanahin'ny Ekipa",
          desc: "Asehoko amin'ny fifandraisana mazava sy fiaraha-miasa mangarahara izany eo anivon'ny ekipa samihafa taranja.",
        },
        {
          title: "Fiahiana ara-teknolojia",
          desc: "Mikaroka fitaovana vaovao hatrany aho mba hampidirana ireo fomba fiasa tsara indrindra eo amin'ny tsena amin'ny asako.",
        },
      ],
      languagesTitle: "Fahaizana Teny",
      JeParle: "Teny ampiasaina",
      languages: [
        { name: "Malagasy", level: "Tenin-dreny" },
        { name: "Frantsay", level: "Fifehezana arak'asa" },
        { name: "Anglisy", level: "Fahatakarana ara-teknika" },
      ],
      stats: [
        { value: "M1", label: "Master amin'ny Informatika (mbola mianatra)" },
        { value: "2025–26", label: "Stage développeur Full Stack" },
        { value: "Web · Mobile · Data", label: "Sehatra fampandrosoana" },
      ],
    },
    contact: {
      title: "Andao hifandray",
      subtitle:
        "Manana tetikasa lehibe, soso-kevitra fiaraha-miasa, na tolotra asa ianao? Aza misalasala mifandray amiko fa vonona hifampiresaka aho!",
      coordinatesTitle: "Mombamomba ny fifandraisana",
      emailLabel: "Imailaka arak'asa",
      locationLabel: "Toerana",
      locationValue: "Antananarivo, Madagasikara",
      namePlaceholder: "Ny anaranao feno",
      emailPlaceholder: "Ny adiresy imailakao",
      messagePlaceholder:
        "Hazavao amin'ny fohifohy ny tetikasanao na ny fanontanianao...",
      sendBtn: "Alefaso ny hafatra",
    },
    projects: {
      title: "Tetikasa farany",
      subtitle:
        "Indreto misy santionany amin'ireo asa vitako arak'asa sy akademika, maneho ny fahaizako ara-teknika.",
      labels: {
        front: "Frontend",
        back: "Backend",
        db: "Angon-drakitra",
        code: "Kaody fototra",
        demo: "Andrana",
        details: "Hijery",
      },
      items: [
        {
          title: "Fampiharana fanisam-bahoaka",
          pitch:
            "Fampiharana web fanisam-bahoaka natao nandritra ny stage, misy fitantanana andraikitra sy mpanampy AI.",
        },
        {
          title: "Planify",
          pitch:
            "Fampiharana Flutter handaminana ny asa andavanandro, mandeha tsy misy Internet miaraka amin'ny sync Supabase azo isafidianana.",
        },
        {
          title: "Horizon Voyages",
          pitch:
            "Tranonkalan'ny masoivoho fizahantany mampiseho toerana, tolotra ary taratasy fifandraisana.",
        },
        {
          title: "OmniStock",
          pitch:
            "Fampiharana finday fitantanana tahiry misy scanner barcode sy API FastAPI.",
        },
        {
          title: "Bulletin akademika",
          pitch:
            "Fampiharana Laravel fitantanana mpianatra sy naoty ary famoronana bulletin PDF.",
        },
        {
          title: "Portfolio manokana",
          pitch:
            "Portfolio amin'ny teny roa mampiseho ny tetikasa sy ny lalam-piofanako, misy pejy manokana isaky ny tetikasa.",
        },
      ],
    },
    techStack: {
      title: "Fahaizana & fitaovana",
      subtitle:
        "Ireo teknolojia nampiasaiko tamin'ny tetikasa, ny fianarana ary ny traikefa arak'asa.",
      categories: [
        { title: "Front-end" },
        { title: "Back-end & API" },
        { title: "Mobile" },
        { title: "Data & BI" },
        { title: "Fitaovana & fomba fiasa" },
      ],
    },
    academic: {
      title: "Fianarana sy Diplaoma",
      subtitle:
        "Ny lalam-piofanako akademika sy ireo fahaizana fototra azoko mandritra izany.",
      labels: {
        inProgress: "Am-panatanterahana",
        completed: "Azoko",
        skills: "Fahaizana fototra",
      },
      items: [
        {
          degree: "Master 1 amin'ny Informatika",
          institution: "IS-INFO (Institut Supérieur d'Informatique)",
          location: "Ampasamadinika, Antananarivo",
          period: "Ankehitriny",
          status: "in-progress",
          description:
            "Fanohizana ny fianarana ambony amin'ny Informatika, fanatsarana ny injeneria rindrambaiko sy ny arkitektiora rafitra.",
          skills: [
            "Arkitektiora rindrambaiko",
            "Fampandrosoana Web",
            "Fitantanana tetikasa",
          ],
        },
        {
          degree: "Licence Professionnelle amin'ny Informatika",
          institution: "IS-INFO (Institut Supérieur d'Informatique)",
          location: "Ampasamadinika, Antananarivo",
          period: "2023 - 2026",
          status: "completed",
          description: "Azoko miaraka amin'ny fizohana tsara indrindra.",
          skills: [
            "Arkitektiora rindrambaiko",
            "Fampandrosoana Web",
            "Fitantanana tetikasa",
            "Famolavolana",
          ],
        },
        {
          degree: "Baccalauréat Série D",
          institution: "LMA (Lycée Moderne Ampefiloha)",
          location: "Antananarivo, Madagasikara",
          period: "2021",
          status: "completed",
          description: "Azoko miaraka amin'ny fizohana Assez Bien.",
          skills: [],
        },
      ],
    },
    footer: {
      description:
        "Mpamolavola Full-Stack & Data mamorona fampiharana web sy finday ary mamadika ny angon-drakitra ho fahalalana azo ampiasaina.",
      available: "Azo raisina ho an'ny fahafahana vaovao",
      navTitle: "Fizahavana haingana",
      connectTitle: "Andao hifandray hatrany",
      connectText:
        "Mitady hanatanteraka tetikasa na hanamafy ny ekipanao ianao? Aza misalasala manoratra amiko.",
      rights: "Zo rehetra voaaro.",
      builtWith: "Natao tamin'ny",
      nav: {
        home: "Fandraisana",
        projects: "Tetikasa",
        skills: "Fahaizana",
        about: "Momba ahy",
        academic: "Fianarana",
      },
    },
  },
};
