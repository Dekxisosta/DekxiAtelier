/** A project shown in the Projects section. Edit this list by hand. Repositories pinned on GitHub are fetched and shown above it. */
export type Project = {
  name: string;
  /** One or two sentences; leave empty to show none. */
  description: string;
  language?: string;
  /** Year the project started. */
  year: number;
  /** Live site. */
  site?: string;
  /** Source code, only for public repositories. */
  repo?: string;
  /** Cover image, e.g. a file in public/assets/projects. */
  image?: string;
  tags?: string[];
};

/** In display order. Seeded from the GitHub repository list in December 2026. */
export const PROJECTS: Project[] = [
  {
    name: "camellia-wiki",
    description: "",
    language: "PowerShell",
    year: 2026,
    site: "https://dekxisosta.github.io/camellia-wiki/",
    repo: "https://github.com/Dekxisosta/camellia-wiki",
  },
  {
    name: "dev-portfolio",
    description: "Personal developer portfolio built with React and Vite, featuring project showcases, tech stack categorization, responsive design, and a contact form",
    language: "JavaScript",
    year: 2026,
    site: "https://dekxi-portfolio.vercel.app",
  },
  {
    name: "knr-web",
    description: "KNR Collective marketing site — Astro 5, React, Tailwind v4",
    language: "Astro",
    year: 2026,
    site: "https://knr-web-pearl.vercel.app",
  },
  {
    name: "yu-perennia-discord-bot",
    description: "Version 1.0.0-alpha.1, currently in development phase. Interactive and feature-rich Discord bot using Discord.py",
    language: "Python",
    year: 2025,
    site: "https://yu-perennia-discord-bot.vercel.app/",
  },
  {
    name: "iron-and-fade-barber-showcase",
    description: "",
    language: "JavaScript",
    year: 2026,
    site: "https://iron-and-fade-barber-showcase.vercel.app",
  },
  {
    name: "ivory-and-co-showcase",
    description: "",
    language: "TypeScript",
    year: 2026,
    site: "https://ivory-and-co-showcase.vercel.app",
  },
  {
    name: "paisen-mutt-showcase",
    description: "",
    language: "TypeScript",
    year: 2026,
    site: "https://paisen-mutt-showcase.vercel.app",
  },
  {
    name: "stackd-burger-joint-showcase",
    description: "",
    language: "JavaScript",
    year: 2026,
    site: "https://stackd-showcase.vercel.app",
  },
  {
    name: "dekxi-atelier",
    description: "Dekxi Atelier — a personal corner of the internet where bio, socials, live status, devlog, and friends all live on one page. Part linktree, part portfolio, part digital diary.",
    language: "TypeScript",
    year: 2026,
    site: "https://dekxi-atelier.vercel.app",
  },
  {
    name: "QuickMart",
    description: "A Honkai: Star Rail-themed POS terminal built with Java Swing — features operator login, receipt rendering via JEditorPane, transaction logging, and a modular model/gui/theme/controller architecture.",
    language: "Java",
    year: 2026,
  },
  {
    name: "Tainote",
    repo: "https://github.com/Dekxisosta/TainoteFX",
    description: "A JavaFX desktop note-taking app that tracks your writing habits — live word/character counts, WPM and session stats, SQLite-backed persistence, and theme/companion personalization (Light, Chaos, Sakura; Tairitsu, Agnes Tachyon, Megumin).",
    language: "Java",
    year: 2026,
  },
  {
    name: "AsacocoEventBooking",
    description: "Sample Program made for the course Computer Programming 2 that mimics an Event Ticket Booking System, uses JSwing GUI. A toy project for university",
    language: "Java",
    year: 2025,
    tags: ["university-coursework"],
  },
  {
    name: "cc-minecraft-join-setup",
    description: "A React setup guide and scripts that connect a friend's computer to a private Minecraft server over Tailscale",
    language: "JavaScript",
    year: 2026,
    site: "https://cc-minecraft-join-setup.vercel.app",
  },
  {
    name: "StatSim",
    description: "A customizable idle simulator featuring pet gacha, upgrade systems, crafting, rebirths, quests, and multi-simulator support. Perfect for figuring out tycoon balancing",
    language: "JavaScript",
    year: 2026,
    site: "https://statsim.vercel.app",
  },
  {
    name: "awssbguc-web",
    description: "",
    language: "TypeScript",
    year: 2026,
    site: "https://awssbguc-web.vercel.app",
  },
  {
    name: "tainote-tauri",
    description: "",
    year: 2026,
  },
  {
    name: "dekxi-win11-config",
    description: "Ready to set up. Ready to migrate. My personal Windows 11 configuration, tools, and environment",
    language: "CSS",
    year: 2026,
  },
  {
    name: "ddeonut-links-site",
    description: "A personal birthday website for my little sister, created in under an hour using pure HTML, CSS, and JavaScript. Optimized for fast loading and responsive across devices.",
    language: "HTML",
    year: 2025,
    site: "https://minchie.vercel.app",
  },
  {
    name: "Voltraak",
    description: "Voltraak is a full-stack inventory management system for real-time stock tracking, batch management, reconciliation, and procurement.",
    language: "PHP",
    year: 2026,
    site: "https://voltraak.vercel.app",
  },
  {
    name: "DevCue",
    description: "An open-source, cross-platform notification utility for AI coding agents. Trigger sounds and notifications when agents complete tasks, fail, or need your attention",
    language: "C#",
    year: 2026,
  },
  {
    name: "awssbg-uc-assets-repo",
    description: "Repository for the official AWS Student Builder Group – University of Cabuyao Discord server. Includes branding assets, bot configurations, server templates, documentation, and resources used to manage the community.",
    year: 2026,
  },
  {
    name: "zenless-collective",
    description: "A clean, distraction-free eCommerce platform for tech products — React + Laravel full-stack build with a complete admin panel (inventory, orders, payments, customers) and a curated shopping experience powered by TanStack Query, MSW, and TailwindCSS.",
    language: "JavaScript",
    year: 2026,
  },
  {
    name: "rbx-relaykit",
    description: "Plug-and-play Roblox client framework with strict server-authoritative enforcement — modular, secure, and ready to integrate",
    language: "Lua",
    year: 2025,
  },
  {
    name: "psydex-wiki",
    description: "Psydex Wiki — A Pokédex web app to explore and discover Pokémon",
    language: "JavaScript",
    year: 2026,
    site: "https://psydex-wiki.vercel.app/",
  },
  {
    name: "num_guess_console",
    description: "Python practice beginner program. Number guessing game with some cool features!",
    language: "Python",
    year: 2025,
  },
  {
    name: "KagayakiDispatchConsole",
    description: "💢🚑 CCS107 Custom Data Structures Implementation   A console simulation of an emergency dispatch system, showcasing custom queue structures, priority routing, and real-time request handling.",
    language: "Java",
    year: 2025,
    tags: ["dsa", "java"],
  },
  {
    name: "CodechumSokobanSolver",
    description: "🐈 Codechum Challenge solution for solving a Sokoban game which only gets the minimum number of moves to be performed",
    language: "Java",
    year: 2025,
  },
  {
    name: "UmiseaRetailConsole",
    description: "🦐🪸 CCS107 Doubly Linked List implementation project. Mimics a smart inventory and sales management system with a separate module for reports and analytics",
    language: "Java",
    year: 2025,
  },
  {
    name: "product-preview-card-challenge",
    description: "A Frontend Mentor challenge. In this challenge, I use a CSS processor SCSS in making a product preview card",
    language: "SCSS",
    year: 2025,
    site: "https://dekxisosta.github.io/product-preview-card-challenge/",
  },
  {
    name: "EncloSys",
    description: "Inspired by Shubaruuu's Z-Inventory. Console-based zoo enclosure system that keeps animal data, toy project",
    language: "Java",
    year: 2025,
    tags: ["university-coursework"],
  },
  {
    name: "blog-preview-card-challenge",
    description: "a Frontend Mentor challenge. The goal is to make interactive elements using vanilla HTML and CSS",
    language: "CSS",
    year: 2025,
    site: "https://dekxisosta.github.io/blog-preview-card-challenge/",
    tags: ["frontendmentor-challenge"],
  },
];
