export interface Skill {
  name: string;
  level: number; // 1-5 or 1-100
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  bullets?: string[];
  skills?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  note?: string;
  link?: {
    live?: string;
    github?: string;
    text?: string;
    text2?: string;
    website?: string;
    web_app?: string;
  };
  featured: boolean;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  location?: string;
  startDate: string;
  endDate: string | "Present";
  description?: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
  skills?: string[];
}

// Main Portfolio Configuration

export const portfolioConfig = {

  // Personal Information

  name: "Dickson Anoibi",

  title: "Software Engineer",

  email: "anoibidickson@gmail.com",

  location: "Nigeria (Remote & Open to Relocation)",

  bio: `Full-Stack Software Engineer with up to 6 years of experience building and maintaining web applications, mobile applications, backend services, and API-driven platforms.

React • Next.js • React Native • Node.js • PHP • Laravel
JavaScript • TypeScript • MySQL • PostgreSQL
REST APIs • Payment Gateway Integration • AI Integration
Docker • AWS • Git • CI/CD • Linux`,

  about: `⚡ Building scalable web and mobile applications from idea to production.

⚡ React • Next.js • React Native • Node.js • PHP • Laravel

⚡ JavaScript • TypeScript • HTML • CSS • Tailwind CSS

⚡ MySQL • PostgreSQL • MongoDB • REST APIs

⚡ Payment Gateway Integration • Stripe • Paystack • Flutterwave

⚡ Git • Docker • AWS • CI/CD • Linux

⚡ Certified in AI Agent Evaluation (Mercor, 2026)

⚡ Open to remote opportunities and relocation.`,

  resumeLink: "/Anoibi_Dickson_Miracle_Software_Engineer.pdf",

  // Social Links

  socialLinks: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/dickson-anoibi-1458a33a6",
      icon: "linkedin"
    },
    {
      name: "Facebook",
      url: "https://web.facebook.com/profile.php?id=61581537456477",
      icon: "facebook"
    },
    {
      name: "GitHub",
      url: "https://github.com/clean-kodes001",
      icon: "github"
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/2348146360057",
      icon: "whatsapp"
    }
  ] as SocialLink[],

  // Skills

  skills: [
    {
      category: "Frontend Development",
      items: [
        "React",
        "Next.js",
        "React Native",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "Redux",
        "Framer Motion"
      ]
    },
    {
      category: "Backend Development",
      items: [
        "Node.js",
        "Express.js",
        "PHP",
        "Laravel",
        "Java",
        "REST APIs",
        "GraphQL",
        "API Integration"
      ]
    },
    {
      category: "Databases",
      items: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Prisma"
      ]
    },
    {
      category: "Payments & Fintech",
      items: [
        "Stripe",
        "Paystack",
        "Flutterwave",
        "Payment Gateway Integration",
        "Financial API Integration",
        "Cryptocurrency APIs"
      ]
    },
    {
      category: "Tools & Technologies",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "AWS",
        "Figma",
        "Jest",
        "CI/CD",
        "Linux",
        "AI Agent Evaluation",
        "AI Integration"
      ]
    }
  ] as SkillCategory[],

  // Professional Experience

  experiences: [

    {
      title: "Senior Frontend & Backend Developer",
      company: "Coinly Limited",
      location: "Nigeria",
      startDate: "Nov 2024",
      endDate: "Feb 2026",

      description: "Contributed to the development and maintenance of the company's mobile application and supporting backend services.",

      bullets: [
        "Developed and maintained major features of the company's mobile application using React Native and TypeScript.",
        "Worked on frontend functionality and backend integrations to deliver seamless mobile experiences.",
        "Integrated RESTful APIs and financial services into application workflows.",
        "Implemented and maintained features supporting cryptocurrency transactions and bill payments.",
        "Collaborated with designers and backend developers to translate product requirements into functional features.",
        "Troubleshot application issues and contributed to performance improvements and maintenance."
      ],

      skills: [
        "React Native",
        "TypeScript",
        "JavaScript",
        "PHP",
        "MySQL",
        "REST APIs",
        "Fintech"
      ]
    }

  ] as Experience[],

  // Projects

  projects: [

    {
      id: "Kudipoint",

      title: "Kudipoint — Fintech API & Bill Payment Platform",

      description: "Worked across the backend and frontend of a fintech platform providing financial services, bill payment APIs, cryptocurrency-related services, and AI-powered solutions. Contributed to API development, financial service integrations, backend functionality, and user-facing interfaces.",

      tags: [
        "PHP",
        "JavaScript",
        "TypeScript",
        "REST APIs",
        "Fintech",
        "Financial Integrations",
        "AI"
      ],

      image: "/IMG_20261229_123841.jpg",

      link: {
        website: "https://kudipoint.ng/",
        text: "Visit Kudipoint"
      },

      featured: true
    },

    {
      id: "SwipeKlin",

      title: "SwipeKlin — Mobile App UI Rebuild & Backend Maintenance (Canada, 2026)",

      description: "Contracted to rebuild the frontend of a cleaning service mobile application. Translated Figma designs into a production-ready React Native interface while contributing to backend maintenance, API integration, authentication workflows, and application deployment.",

      tags: [
        "React Native",
        "TypeScript",
        "Expo",
        "Figma",
        "UI/UX",
        "API Integration",
        "Mobile Development"
      ],

      image: "/IMG_20261229_123429.jpg",

      link: {
        website: "https://play.google.com/store/apps/details?id=com.swipeklin.app",
        text: "Visit Play Store"
      },

      featured: true
    },

    {
      id: "jewels-by-brownie",

      title: "Jewels by Brownie — E-commerce Jewelry Store (Canada, 2026)",

      description: "Developed a full-featured e-commerce storefront for a jewelry brand. Features include product catalogues, categories, collections, shopping cart, multi-step checkout, Stripe payment integration, order tracking, favorites, customer reviews, newsletter functionality, and backend administration capabilities.",

      tags: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "PHP",
        "MySQL",
        "REST API",
        "Stripe",
        "E-commerce"
      ],

      image: "/jbb-preview.jpeg",

      link: {
        website: "https://jewelsbybrownie.com",
        text: "Visit Store"
      },

      featured: true
    },

    {
      id: "coinly",

      title: "Coinly Mobile App — Fintech Application (Nigeria, 2024)",

      description: "Developed features for a fintech mobile application supporting bill payments, cryptocurrency transactions, cryptocurrency purchases and sales, and other financial services.",

      tags: [
        "React Native",
        "PHP",
        "MySQL",
        "TypeScript",
        "JavaScript",
        "Fintech",
        "REST APIs"
      ],

      image: "/coinly.jpg",

      link: {
        website: "https://coinlyapp.io",
        text: "Visit Website"
      },

      featured: true
    },

    {
      id: "vendoor",

      title: "Vendoor — Multi-Vendor E-commerce Platform (Nigeria, 2026)",

      description: "A multi-vendor e-commerce platform connecting buyers and sellers through a unified online marketplace. The platform supports vendor and buyer workflows, product management, and marketplace functionality.",

      tags: [
        "Next.js",
        "Node.js",
        "JavaScript",
        "E-commerce",
        "Full-Stack Development"
      ],

      image: "/IMG-20260421-WA0003.jpg",

      link: {
        website: "https://vendoor.ng",
        text: "Visit Website"
      },

      featured: true
    },

    {
      id: "drone",

      title: "DJI Drone Monitoring & Control Software (2023)",

      description: "Developed software components for a drone monitoring and control system involving DJI hardware, real-time communication, tracking, and remote-control functionality.",

      tags: [
        "Java",
        "WebSockets",
        "Node.js",
        "Real-Time Systems",
        "Drone Technology"
      ],

      image: "/IMG_1324-1024x576.jpg",

      link: {
        text: "Contact for Software Demo",
        web_app: "https://wa.me/2348146360057"
      },

      note: "Contact for access to the software demonstration and implementation details.",

      featured: true
    },

    {
      id: "swift",

      title: "Swift Ride — iOS & Android Ride Booking Application (2025)",

      description: "Built a mobile ride-booking application for the Nigerian market using React Native and Expo. Integrated backend services, real-time communication, and application functionality for ride-booking workflows.",

      tags: [
        "React Native",
        "Expo",
        "MySQL",
        "Pusher",
        "Laravel",
        "Mobile Development"
      ],

      image: "/Screenshot_21-1-2026_172524_play.google.com.jpeg",

      link: {
        text: "Download Latest APK",
        web_app: "https://expo.dev/artifacts/eas/58qXA9sLx6sy9hD5PD-PXHluqGMO3Dc2PWJXI8RX_Ow.apk"
      },

      featured: true
    },

    {
      id: "maize-farm-disease-detector",

      title: "AI-Powered Hardware System for Detecting and Treating Maize Crop Diseases (2024)",

      description: "Designed and developed an intelligent hardware system capable of detecting and treating maize leaf diseases such as blight, rust, and leaf spot. The project integrates computer vision, Raspberry Pi hardware, a trained machine learning model, and automated chemical-spraying actuators to identify infected leaves and apply targeted treatment.",

      tags: [
        "Raspberry Pi",
        "Python",
        "Scikit-learn",
        "Machine Learning",
        "Artificial Intelligence",
        "Computer Vision",
        "Hardware Engineering"
      ],

      image: "/Screenshot_5-3-2026_12641_portfolio-zeta-nine-fqlbdmabv0.vercel.app.jpeg",

      link: {
        website: "/thesis.pdf",
        web_app: "/fork-of-98-accurate-maize-leaf-disease-detect.ipynb",
        text: "Documentation",
        text2: "Kaggle"
      },

      featured: true
    },

    {
      id: "ghost",

      title: "Ghost Team — Developer Collaboration Dashboard (USA, 2023)",

      description: "Developed a collaborative dashboard interface designed to help developers manage and collaborate on projects in real time.",

      tags: [
        "React",
        "Tailwind CSS",
        "PostgreSQL",
        "Web Development"
      ],

      image: "/Screenshot_3-7-2025_72836_ghost-vert.vercel.app.jpeg",

      link: {
        live: "https://ghost-vert.vercel.app/",
        github: "https://github.com/Dickson2020/ghost-project",
        website: "https://ghost-vert.vercel.app/",
        text: "GitHub Repository"
      },

      featured: true
    }

  ] as Project[],

  // Education & Certifications

  education: [

    {
      degree: "Bachelor of Technology (B.Tech) in Computer Science",

      institution: "Federal University of Technology, Minna",

      location: "Minna, Niger State, Nigeria",

      startDate: "Nov 2019",

      endDate: "Jan 2025",

      description: "Graduated with Second Class Lower (2:2). Academic focus included software engineering, programming, problem-solving, database design, and computer systems."
    },

    {
      degree: "Full-Stack Web Development",

      institution: "Coding Academy",

      location: "Online",

      startDate: "Jan 2017",

      endDate: "Present",

      description: "Training in web development fundamentals and modern full-stack development technologies."
    },

    {
      degree: "Introduction to Agents",

      institution: "Mercor",

      location: "Online",

      startDate: "Oct 2026",

      endDate: "Oct 2026",

      description: "Successfully completed the Introduction to Agents course, demonstrating rigor, calibration, and clarity in AI agent evaluation. Completed all 13 lessons.",

      credentialId: "MRC-2026-MKH397X8",

      verificationUrl: "https://work.mercor.com/learn/verify/MRC-2026-MKH397X8",

      image: "/mercor-certificate.jpg",

      skills: [
        "AI Agent Evaluation",
        "Rigor",
        "Calibration",
        "Clarity",
        "AI Safety"
      ]
    }

  ] as Education[],

  // Contact Information

  contactInfo: {
    email: "anoibidickson@gmail.com",
    phone: "+234 814 636 0057",
    location: "Nigeria (Open to Remote & Relocation)"
  }

};
