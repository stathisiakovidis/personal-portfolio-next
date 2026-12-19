export const PROFESSIONAL_TITLE = "DevOps Engineer";
export const PROFESSIONAL_TITLE_WITH_NAME = "Stathis Iakovidis - DevOps Engineer";

export const PROFESSIONAL_DESCRIPTIONS = {
  shortBio: "a DevOps Engineer with a passion for building robust, scalable infrastructure and automating deployment processes.",
  
  homeScreenDescription: "As a skilled DevOps engineer, I am dedicated to designing and maintaining robust infrastructure, automating deployment pipelines, and optimizing cloud environments. Discover my portfolio for a complete overview of my skills, achievements, and professional journey.",
  
  aboutDescription: [
    "Hi, I'm Stathis Iakovidis, a DevOps and platform engineer on the Platform Operations team at Studyportals, an international study-choice platform used by millions of students.",
    "I work on the AWS CDK and GitHub Actions platform most of our services deploy through, and on the tooling behind our DORA delivery metrics. Recent results: about 40% faster deployments for a core service, a 9x faster test suite, and a read-only network map across 26+ AWS accounts.",
    "I find the root cause before I fix anything, and I build tools that are safe by default. AWS Certified Developer – Associate, working towards Solutions Architect – Professional."
  ]
};

export const SEO_META = {
  homePage: {
    title: "Stathis Iakovidis | DevOps Engineer Portfolio",
    description: "DevOps Engineer portfolio showcasing projects, skills, and experiences. Specializing in cloud infrastructure, CI/CD pipelines, and containerization.",
    ogTitle: "Stathis Iakovidis | DevOps Engineer Portfolio",
    ogDescription: "DevOps Engineer portfolio showcasing projects, skills, and experiences.",
    twitterTitle: "Stathis Iakovidis | DevOps Engineer Portfolio",
    twitterDescription: "DevOps Engineer portfolio showcasing projects, skills, and experiences.",
  },
  aboutPage: {
    title: "About | Stathis Iakovidis - DevOps Engineer",
    description: "Learn about Stathis Iakovidis, a DevOps Engineer with 3+ years of experience building scalable infrastructure, automating deployments, and optimizing cloud environments.",
    ogTitle: "About | Stathis Iakovidis - DevOps Engineer",
    ogDescription: "Learn about Stathis Iakovidis, a DevOps Engineer with 3+ years of experience.",
    twitterTitle: "About | Stathis Iakovidis - DevOps Engineer",
    twitterDescription: "Learn about Stathis Iakovidis, a DevOps Engineer with 3+ years of experience.",
  }
};

export const TEXTS = {
  experience: {
    intern: {
      title: "Software Developer Intern",
      description: "During my tenure as a software developer intern, I cultivated foundational skills in Android app development and Node.js. I gained practical experience in crafting intuitive Android applications, mastering fundamental concepts in Java/Kotlin, UI design, and data management.",
      company: "Entranet Ltd",
      companyAddress: "Thessaloniki, Greece",
      companyLink: "https://entranet.gr/en/",
      time: "Mar 2021 - Sep 2021",
    },
    exp1: {
      title: "Full Stack Developer",
      description: "Transitioning from a software developer intern to a full-time role, my skill set has seen significant growth. I specialized in React and React Native, crafting seamless cross-platform apps with expertise. My Java/Kotlin proficiency has advanced, enabling intricate functionalities and optimized app performance.\n\nBeyond coding, I actively assisted customers with technical issues and liaised with manufacturers. Moreover, I've expanded into Python scripting for automating company processes, showcasing adaptability and versatility in aiding automation initiatives.\n\nThis journey sharpened my technical acumen and widen my skill set, empowering me to contribute across diverse software domains. As a flexible software expert, I'm adept at solving complex problems with comprehensive solutions.",
      company: "Entranet Ltd",
      companyAddress: "Thessaloniki, Greece",
      companyLink: "https://entranet.gr/en/",
      time: "Oct 2021 - Sep 2024",
    },
    exp2: {
      title: "Medior DevOps Engineer",
      description: "Platform Operations team at Studyportals, an international study-choice platform used by millions of students.",
      highlights: [
        "Own and extend an internal AWS CDK-based platform for pipeline orchestration and stack management (GitHub Actions, Docker), the shared deployment pipeline most company services use.",
        "Cut a core service's deployment time from about 14.2 to 8.7 minutes (about 40% faster) through controlled experiments on production-like copies, keeping every production health check.",
        "Own the tooling behind the company's DORA metrics dashboards. Consolidated scattered scripts into one tested tool and fixed batch-release misreporting (88 reported gaps reduced to 7 real ones).",
        "Led a build-versus-buy decision and designed an automated, read-only network map across 26+ AWS accounts and 6 regions (Organizations, StackSets).",
        "Made the team's test suite 9x faster (12.6 s to 1.4 s) with 90% less memory.",
        "Lead credential rotation across production systems with AWS Secrets Manager and SSM Parameter Store.",
      ],
      company: "Studyportals B.V.",
      companyAddress: "Eindhoven Area, Netherlands · Hybrid",
      companyLink: "https://studyportals.com/",
      time: "Oct 2024 - Present",
    },
  },

  education: {
    bachelors: {
      title: "Bachelor's degree, Computer Science and Economics",
      description: "",
      field: "Applied Informatics",
      place: "University of Macedonia",
      time: "2016 - 2021"
    },
    courses: {
      title: "Online Coursework",
      description: "",
      place: "Udemy and Coursera",
      time: "2016 - Present"
    }
  },

  homeScreen: {
    title: "Building Reliable Systems with Automation and Code.",
    description: PROFESSIONAL_DESCRIPTIONS.homeScreenDescription
  }
};
