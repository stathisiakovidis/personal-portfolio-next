export const PROFESSIONAL_TITLE = "DevOps Engineer";
export const PROFESSIONAL_TITLE_WITH_NAME = "Stathis Iakovidis - DevOps Engineer";

export const PROFESSIONAL_DESCRIPTIONS = {
  shortBio: "a DevOps and platform engineer building the AWS CDK and GitHub Actions platform teams deploy through.",
  
  homeScreenDescription: "I'm a DevOps and platform engineer at Studyportals and an AWS Certified Developer - Associate. I build the AWS CDK and GitHub Actions platform our services deploy through, and the tooling behind our DORA delivery metrics: faster deployments, faster tests and safer infrastructure, by default.",
  
  aboutDescription: [
    "Hi, I'm Stathis Iakovidis, a DevOps and platform engineer on the Platform Operations team at Studyportals, an international study-choice platform used by millions of students.",
    "I work on the AWS CDK and GitHub Actions platform most of our services deploy through, and on the tooling behind our DORA delivery metrics. Recent results: about 40% faster deployments for a core service, a 9x faster test suite, and a read-only network map across 26+ AWS accounts.",
    "I find the root cause before I fix anything, and I build tools that are safe by default. AWS Certified Developer - Associate, working towards Solutions Architect - Professional."
  ]
};

export const SEO_META = {
  homePage: {
    title: "Stathis Iakovidis | DevOps Engineer Portfolio",
    description: "Portfolio of Stathis Iakovidis, DevOps and platform engineer and AWS Certified Developer - Associate. AWS CDK, GitHub Actions, CI/CD and DORA metrics.",
    ogTitle: "Stathis Iakovidis | DevOps Engineer Portfolio",
    ogDescription: "DevOps Engineer portfolio showcasing projects, skills, and experiences.",
    twitterTitle: "Stathis Iakovidis | DevOps Engineer Portfolio",
    twitterDescription: "DevOps Engineer portfolio showcasing projects, skills, and experiences.",
  },
  aboutPage: {
    title: "About | Stathis Iakovidis - DevOps Engineer",
    description: "Learn about Stathis Iakovidis, a DevOps and platform engineer with 5+ years of experience, working on AWS CDK, GitHub Actions, CI/CD and DORA metrics.",
    ogTitle: "About | Stathis Iakovidis - DevOps Engineer",
    ogDescription: "Learn about Stathis Iakovidis, a DevOps and platform engineer with 5+ years of experience.",
    twitterTitle: "About | Stathis Iakovidis - DevOps Engineer",
    twitterDescription: "Learn about Stathis Iakovidis, a DevOps and platform engineer with 5+ years of experience.",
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
      companyAddress: "Eindhoven Area, Netherlands - Hybrid",
      companyLink: "https://studyportals.com/",
      time: "Oct 2024 - Present",
    },
  },

  education: {
    bachelors: {
      title: "Bachelor of Science in Applied Informatics - Computer Science",
      description: "",
      field: "",
      place: "University of Macedonia, Thessaloniki",
      time: "Sep 2016 - Jan 2022"
    },
    awsDeveloper: {
      title: "AWS Certified Developer - Associate",
      description: "",
      place: "Amazon Web Services",
      time: "Apr 2026",
      field: ""
    },
    awsSolutionsArchitect: {
      title: "AWS Certified Solutions Architect - Professional",
      description: "",
      place: "Amazon Web Services",
      time: "In progress",
      field: ""
    }
  },

  homeScreen: {
    title: "Building Reliable Systems with Automation and Code.",
    description: PROFESSIONAL_DESCRIPTIONS.homeScreenDescription
  }
};
