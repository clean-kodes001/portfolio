export interface Skill {
  name: string;
  level: number; // 1-5 or 1-100
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  startDate: string; // Format: "MMM YYYY" e.g. "Jan 2020"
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
  link?: {
    live?: string;
    github?: string;
    text?: string;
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

// Main configuration for the portfolio
export const portfolioConfig = {
// Personal Info
name: "Dickson Anoibi",
title: "Software Engineer",
email: "anoibidickson@gmail.com",
location: "Abuja, Nigeria",
bio: `Full-Stack Software Engineer turning ideas into real, scalable web & mobile apps since 2019.  
| React • React Native • Node.js • PHP • Java  
| Payment Gateway Integration • Stripe • Paystack • Flutterwave • B2C APIs  
| JavaScript • TypeScript • HTML • CSS • Bootstrap  
| MySQL • PostgreSQL • REST APIs • API Integration  
| Git • Docker • AWS • CI/CD • Linux`,

about: `⚡ Turn any idea into a working, high-performance app  
⚡ React • React Native • Node.js • PHP • Java  
⚡ JavaScript • TypeScript • HTML • CSS • Bootstrap  
⚡ MySQL • PostgreSQL • REST APIs • API Integration  
⚡ Git • Docker • AWS • CI/CD • Linux  
⚡ Certified in AI Agent Evaluation (Mercor, 2026)`,
  resumeLink: "/Anoibi_Dickson_Miracle_Software_Engineer.pdf",

  // Social Links
  socialLinks: [
     {name: "Linkedin",
      url: "https://www.linkedin.com/in/dickson-anoibi-1458a33a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      icon: "linkedin"
    },
     {name: "Facebook",
      url: "https://web.facebook.com/profile.php?id=61581537456477",
      icon: "facebook"
    },
    {
      name: "GitHub",
      url: "https://github.com/clean-kodes001",
      icon: "github"
    },
    {name: "Whatsapp",
      url: "https://wa.me/+2348146360057",
      icon: "whatsapp"
    }
  ] as SocialLink[],

  // Skills
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "PostgreSQL", "Prisma", "MongoDB", "GraphQL"],
    },
    {
      category: "Tools & Others",
      items: ["Git", "Docker", "AWS", "Figma", "Jest", "CI/CD", "AI Agent Evaluation"],
    },
  ],

  // Experience
  experiences: [
    {
      title: "Senior Frontend & Backend Developer",
      company: "Coinly Limited",
      location: "Minna, Nigeria",
      startDate: "Nov 2024",
      endDate: "Feb 2026",
      description: "Lead developer for the company's offical mobile app",
      bullets: [
        "Developed and maintained major features of the company's mobile app using React Native and TypeScript",
        "Collaborated with designers and backend developers to create a seamless user experience",
        "Optimized app performance and reduced load times by 25% through code splitting and lazy loading",
        "Implemented unit and integration tests using Jest and React Testing Library, increasing code coverage to 85%",
        "Mentored junior developers and conducted code reviews to ensure best practices"],
      skills: ["React Native", "TypeScript", "Redux", "MYSQL", "PHP"]
    }

  ] as Experience[],

    // Projects
  projects: [
    {
  id: "Kudipoint",
  title: "Kudipoint — Fintech API & Bill Payment Platform",
  description: "Built the backend APIs and frontend for a fintech platform providing financial services, bill payment APIs, and AI-powered solutions. Worked across the full stack, developing API endpoints, integrating financial services, and building user-facing interfaces.",
  tags: ["PHP", "JavaScript", "TypeScript", "REST APIs", "Fintech", "Full-Stack Development", "AI"],
  image: "/IMG_20261229_123841.jpg",
  link: {
    website: "https://kudipoint.ng/",
    text: "Visit Kudipoint"
  },
  featured: true
},
    {
      id: "SwipeKlin",
      title: "Swipeklin Mobile App — UI Rebuild & Backend Maintenance (CANADA, SASKATCHEWAN, 2026 - Remote) (Available On Playstore, Appstore under review)",
      description: "Contracted to build a brand-new UI for the SwipeKlin app. Translated Figma designs into a pixel-perfect, production-ready React Native frontend.",
      tags: ["React Native", "TypeScript", "Figma", "UI/UX"],
      image: "/IMG_20261229_123429.jpg",
      link: {
        website: "https://play.google.com/store/apps/details?id=com.swipeklin.app",
        text: 'Visit Playstore'
      },
      featured: true
    },
    {
  id: "jewels-by-brownie",
  title: "Jewels by Brownie — E-commerce Jewelry Store (CANADA, MANITOBA 2026)",
  description: "A full-featured e-commerce storefront for a jewelry brand. Includes product catalog with categories and collections, cart, multi-step checkout, Stripe payments, order tracking, favorites, reviews, newsletter, and an admin-ready backend.",
  tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "REST API", "Stripe"],
  image: "/jbb-preview.jpeg",
  link: {
    website: "https://jewelsbybrownie.com",
    text: "Visit store"
  },
  featured: true
},
     {
      id: "coinly",
      title: "Coinly Mobile App(Available on Apple AppStore) Abuja, Nigeria - 2024",
      description: "A full-featured mobile app for bill payments, cryptocurrency transactions, buy & sell cryptocurrencies, and more.",
      tags: ["React Native", "PHP", "MYSQL", "TypeScript", "HTML5", "CSS3"],
      image: "/coinly.jpg",
      link: {
        website: "https://coinlyapp.io",
        text: 'Visit website'
      },
      featured: true
    },
    
    {
      id: "vendoor",
      title: "Vendoor Multipurpose Buy/Sell E-commerce - Niger, Abuja - 2026",
      description: "A web-based multipurpose e-commerce platform for vendors and buyers, connecting noth buyers and sellers seamlessly...",
      tags: ["NextJs","Nodejs"],
      image: "/IMG-20260421-WA0003.jpg",
      link: {
        website: "https://vendoor.ng",
        text: 'Visit website'
      },
      featured: true
    },
     {
       id: "drone",
title: "Military Drone DJI Software(2023), Lagos, Nigeria",
description: "A full-featured mobile app for low-cost, nation-wide DJI drone monitoring, tracking, and remote control.",
tags: ["JAVA", "Websocket", "Nodejs"],
image: "/IMG_1324-1024x576.jpg",
link: {
  text: "Contact for Software Demo",
  web_app: "https://wa.me/+2348146360057"
},
note: "Reach out to discuss access and implementation details for secure drone operations.",
      featured: true
    },
   
   
    {
      id: "swift",
      title: "Swift Ride (2025) - IOS & Android. Niger, Nigeria (New App Built, Old app deprecated)",
      description: "A full-featured mobile app for booking ride within Nigeria.",
      tags: ["React Native", "EXPO", "MYSQL", "Pusher", "Laravel"],
      image: "/Screenshot_21-1-2026_172524_play.google.com.jpeg",
      link: {
        text: "Download Latest APK",
        web_app: "https://expo.dev/artifacts/eas/58qXA9sLx6sy9hD5PD-PXHluqGMO3Dc2PWJXI8RX_Ow.apk",
      },
      featured: true
    },
    {
      id: "maize-farm-disease-detector",
      title: "Intelligent A.I Hardware System for Detecting and Curing Maize Crop Diseases - FINAL YEAR PROJECT (2024)",
      description: "A smart, AI-powered physical system designed to detect and treat maize leaf diseases such as blight, rust, and leaf spot. The system integrates computer vision, Raspberry Pi, and chemical spraying actuators to automatically identify infected maize leaves using a trained AI model and apply targeted treatment through controlled chemical dispensing.",
      tags: ["Raspberry PI", "Python3", "Sci-kit learn", "M.L", "A.I"],
      image: "/Screenshot_5-3-2026_12641_portfolio-zeta-nine-fqlbdmabv0.vercel.app.jpeg",
      link: {
        website: "/thesis.pdf",
        web_app: "/fork-of-98-accurate-maize-leaf-disease-detect.ipynb",
        text: 'Documentation',
        text2: 'Kaggle'
      },
      featured: true
    },
    {
      id: "ghost",
      title: "Ghost Team Developer Dashboard. NY, U.S.A (2023)",
      description: "A platform interface designed to help developers collaborate on different projects in realtime",
      tags: ["Reactjs", "Tailwind CSS", "PostgreSQL"],
      image: "/Screenshot_3-7-2025_72836_ghost-vert.vercel.app.jpeg",
      link: {
        live: "https://github.com/Dickson2020/ghost-project",
        website: "https://ghost-vert.vercel.app/",
        text: 'Github Repository'
      },
      featured: true
    }
  ] as Project[],

  // Education
  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Federal University of Technology",
      location: "Minna, Niger State, Nigeria",
      startDate: "Nov 2019",
      endDate: "Feb 2025",
      description: "Graduated with 2nd class honors. Focused on software engineering, problem solving and database design."
    },
    {
      degree: "W3Scools Full-Stack Web Development Bootcamp",
      institution: "Coding Academy",
      location: "Online",
      startDate: "Jan 2017",
      endDate: "Present",
      description: "Intensive program covering modern web development technologies."
    },
    {
      degree: "Introduction to Agents",
      institution: "Mercor",
      location: "Online",
      startDate: "Oct 2026",
      endDate: "Oct 2026",
      description: "Successfully completed the 'Introduction to Agents' course, demonstrating rigor, calibration, and clarity in AI agent evaluation. Passed with 13/13 lessons completed.",
      credentialId: "MRC-2026-MKH397X8",
      verificationUrl: "https://work.mercor.com/learn/verify/MRC-2026-MKH397X8",
      image: "/mercor-certificate.jpg",
      skills: ["AI Agent Evaluation", "Rigor", "Calibration", "Clarity", "AI Safety"]
    }
  ] as Education[],

  // Contact Info
  contactInfo: {
    email: "anoibidickson@gmail.com",
    phone: "+234 814 636 0057",
    location: "Abuja, Nigeria"
  }
};
