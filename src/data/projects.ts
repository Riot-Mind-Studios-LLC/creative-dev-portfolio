// Projects data, ported from Modern-Portfolio/src/sections/Projects.jsx.
// Add, remove, or edit projects here; the home page and /projects page both read this file.
//   projects           = ad-tech projects (image + link): top section of /projects.
//   frontEndProjects   = vanilla JavaScript front-end and motion projects: Front-End Development section.
//   frameworkProjects  = framework-built sites and apps (Astro, React): Framework Development section.
//   The home page shows 3 at random from all three lists above.
//   miniApps  = React mini-apps that run live on the card. /projects page only.
//   banners   = live 300x250 banners in a row above the home page projects. Home page only.
//   adBanners = live 300x250 banners for the Ad Banners section. /projects page only.

import type { ImageMetadata } from "astro";
import { withBase } from "@/lib/url";
import type { TechKey } from "@/data/tech";

// project images (Astro resizes and compresses these at build time)
import project1 from "@/assets/projects/project1.png";
import project2 from "@/assets/projects/project2.png";
import project4 from "@/assets/projects/project4.png";
import project7 from "@/assets/projects/project7.png";
import project8 from "@/assets/projects/project8.png";
import project9 from "@/assets/projects/project9.png";
import project10 from "@/assets/projects/project10.png";
import project11 from "@/assets/projects/project11.png";
import project12 from "@/assets/projects/project12.jpg";

// tech    = logo row (keys from src/data/tech.ts)
// methods = text row: production and operations methods
export type Project = {
  title: string;
  description: string;
  image: ImageMetadata;
  tech: TechKey[];
  methods: string[];
  link: string; // opens in a new tab
};

// demo = which mini-app component runs on the card (wired up in src/pages/projects.astro)
export type MiniApp = {
  title: string;
  description: string;
  demo: "ListBuilder" | "ExpenseTrackerApp" | "WeatherApp" | "QuotesApp";
  tech: TechKey[];
  methods: string[];
};

export const projects: Project[] = [
  {
    title: "Rich Media - Ad Banners",
    description:
      "Over the past 10+ years, I've hand-coded HTML5 animated ad banners for major agency clients — building each campaign from the ground up in vanilla HTML, CSS, and JavaScript, animated with GreenSock (TweenMax/TimelineMax/GSAP). My work spans automotive, food & beverage, technology, fashion, and pharmaceutical brands including Mercedes-Benz, Google, T-Mobile, Starbucks, Spotify, Toyota, and Converse, built across five agencies handling high-volume production on tight timelines. Every banner is built to spec against IAB standard sizes and platform requirements (DoubleClick, Flashtalking), with a focus on clean, lightweight code, precise cross-browser performance, and pixel-accurate execution from design to final delivery.",
    image: project2,
    tech: ["html", "css", "javascript", "gsap"],
    methods: ["Rich Media", "Ad Banners"],
    link: withBase("apps/banner-projects/index.html"),
  },
  {
    title: "Ad Ops - Project Validator",
    description:
      "Campaign QA Preflight is a browser-based validator that simulates an ad operations team’s pre-trafficking check, using fictional campaign data and no ad server connection. Built in vanilla HTML, CSS, and JavaScript, it reads a banner .zip without running its code and compares it with the selected placement through 10 checks covering package structure, file weight, backup image, dimensions, clickTag setup, click URL, referenced files, and secure and external calls. Each problem includes a plain-English explanation and suggested fix. The tool then assigns a verdict and adds the banner to a trafficking sheet. To use it, select a placement, upload a banner .zip or try a built-in sample, and click Run QA check. Fix any problems, rerun the check, then repeat for each placement and download the CSV.",
    image: project11,
    tech: ["html", "css", "javascript"], // from the description: "Built in vanilla HTML, CSS, and JavaScript"
    methods: [
      "Ad Operations",
      "Campaign QA",
      "Creative QA",
      "Insertion Orders",
      "Ad Trafficking",
      "Click Tracking",
    ],
    link: withBase("apps/campaign-qa-preflight/index.html"),
  },
  {
    title: "Digital Ad Banner Staging Site",
    description:
      "A custom-built, client-facing HTML5 banner staging and review platform that streamlines digital campaign production. Built in vanilla HTML, CSS, and JavaScript, it organizes animated banners by IAB size with fallback previews, live playback, source manifests, clickthrough URLs, and downloads. Color-coded badges track production status with automated versioning. Campaign details feed into a report featuring asset counts, status summaries, timelines, and banner breakdowns. Additional features include sticky navigation, HTML5 validation, design deck viewing, ad standards references, onboarding guides, and a JSON-driven manifest for fast campaign deployment.",
    image: project4,
    tech: ["html", "css", "javascript", "claude"],
    methods: ["Rich Media", "Ad Banners"],
    link: withBase("apps/banner-staging/index.html"),
  },
  {
    title: "Orrin Strata – DCO Banner Set",
    description:
      "One 300x250 HTML5 banner template driven by an eight-row data feed, producing eight targeted ads from a single build: six city audiences, a retargeting ad, and a conquest ad. Each row sets the headline, offer, paint color, call to action, and a tagged click URL. Built on my machine.js GSAP framework with auto-fit copy, the banner weighs about 79 KB with no image files. A preview page shows every variant side by side with the feed that produced it. Adding a new ad means adding a row to the feed, with no changes to the template code, and the same feed fields map directly onto an ad server's dynamic content in Campaign Manager 360 or Flashtalking. The animation runs as a three-frame builderTimeLine sequence, from the car driving in with the headline, to the offer, to an end frame with the paint swatch and a call-to-action button that pulses on hover.",
    image: project10,
    tech: ["html", "javascript", "gsap"], // HTML5 banner on the machine.js GSAP framework (from the description)
    methods: [
      "Dynamic Ad Creative",
      "DCO",
      "Dynamic Creative",
      "Programmatic",
      "Data Feed",
    ],
    link: withBase("apps/orrin-dco/index.html"),
  },
  {
    title: "Dynamic Weather Billboard (DOOH)",
    description:
      "This is a dynamic DOOH (Digital Out-of-Home) billboard creative built in HTML, CSS, and JavaScript. It plays a three-scene loop, and on load it calls the WeatherAPI.com endpoint to fill the second scene with the screen’s city, temperature, and conditions. The location comes from coordinates or a ZIP code passed in by the ad network, with an IP lookup as the fallback. A 2.5-second timeout and preloaded fallback copy keep the screen from going blank if the network drops. All type and layout are sized to the viewport, so one file scales to any screen size.",
    image: project8,
    tech: ["html", "css", "javascript"],
    methods: ["DOOH", "Fetch API", "WeatherAPI.com"],
    link: withBase("apps/dooh-weather.html"),
  },
];

// Front-End Development section on /projects: vanilla JavaScript and GSAP, no framework
export const frontEndProjects: Project[] = [
  {
    title: "Orrin Strata – Scroll-Driven Launch Page",
    description:
      "Product launch page for a fictional electric sports car, built in vanilla HTML, CSS, and JavaScript with GSAP. Features a pinned product reveal, horizontal card scroll with draw-in icons, count-up stats, a live color picker, and parallax, with lighter motion on phones and a reduced-motion fallback. Built as a single self-contained file with no framework, using gsap.matchMedia() to switch between a pinned sideways card scroll on laptops, a four-across row on wide screens, and stacked cards on phones. Card icons draw in with DrawSVG tied to the sideways scroll through ScrollTrigger's containerAnimation, and the car's paint color tweens live from the color picker.",
    image: project9,
    tech: ["html", "css", "javascript", "gsap"],
    methods: ["ScrollTrigger", "SVG Animation"],
    link: withBase("apps/orrin-strata.html"),
  },
  {
    title: "NBA Recent Game Tracker",
    description:
      "NBA Recent Game Tracker is a vanilla JavaScript app that pulls live data from TheSportsDB API. It has an interactive picker: click any of the 30 NBA team badges to load that team’s most recent home game. The API returns the most recent game for the team selected, their opponent and the final scores. The header becomes a badge-vs-badge matchup, and the game card shows the date, opponent, and a win/loss-colored score. GSAP animates each load, and timed fetches, data checks, and loading and error states keep it stable.",
    image: project7,
    tech: ["html", "css", "javascript", "gsap"],
    methods: ["REST API", "TheSportsDB.com"],
    link: withBase("apps/api-list-module/index.html"),
  },
];

// Framework Development section on /projects: sites and apps built with Astro and React
export const frameworkProjects: Project[] = [
  {
    title: "Ad Format Spec Library",
    description:
      "A reference site for standard digital ad formats, built with Astro 7, TypeScript, and Tailwind CSS v4. Each of the seven formats, from the 300×50 mobile banner to the 970×250 billboard, is a Markdown file in a schema-checked content collection, and Astro generates its page at build time: an IAB specs table, a real banner running at true size with replay, a to-scale wireframe showing where the format sits on a news page, a numbered QA checklist, and related formats. Category pages and filter tabs build themselves from the same data, view transitions animate between the grid and each format page, and hero images are served as AVIF and WebP.",
    image: project12,
    tech: ["astro", "typescript", "tailwind", "gsap", "claude"],
    methods: [
      "Content Collections",
      "Static Site",
      "IAB Ad Specs",
      "Creative QA",
    ],
    link: "https://riot-mind-studios-llc.github.io/astro-ad-spec-library/", // separate site: full URL, no withBase
  },
  {
    title: "Grocery List App",
    description:
      "Don't Forget The Bacon is a fully responsive React grocery list app built from scratch with Vite, Tailwind CSS v4, and GSAP. The app features preset item categories organized in a collapsible accordion, a custom item input, light/dark theme toggle, and list export via download, native share, or email. The standout feature is an animated 'Bacon Meter' built with GSAP's useGSAP() hook — a progress bar that fills as items are added, caps below 100% until bacon makes the list, and plays a celebratory spin animation once it does. State is lifted and shared across components using React's useState, with real-time UI updates driven by one-directional data flow. Built solo as a hands-on introduction to modern front-end tooling.",
    image: project1,
    tech: ["react", "vite", "tailwind", "gsap", "claude"],
    methods: [],
    link: withBase("apps/dont-forget-the-bacon/index.html"),
  },
];

export const miniApps: MiniApp[] = [
  {
    title: "A List Builder Mini-App",
    description:
      "An artist needs an easy way to create a quick list based off their ideas. A simple list builder where a user types an item into an input field and clicks a button to add it to a running list below. Each entry is stored in an array in state and rendered as its own list item, with the input clearing itself after each add and empty submissions blocked by a validation guard.",
    demo: "ListBuilder",
    tech: ["react", "vite", "claude"],
    methods: ["Mini-App"],
  },
  {
    title: "An Expense Tracker Mini-App",
    description:
      "A service worker wants a way to track daily tip income and expenses. A daily income and expense tracker built for a tips-based service worker, where a user selects an entry type, enters a description and dollar amount, and adds it to one of two automatically sorted lists. Each entry can be edited or deleted in place, and a running balance at the bottom recalculates itself from the current entries rather than being stored separately. It's a full CRUD app — create, read, update, and delete — built on a single array of entries with unique IDs.",
    demo: "ExpenseTrackerApp",
    tech: ["react", "vite", "claude"],
    methods: ["Mini-App"],
  },
  {
    title: "A Weather Tracker API Mini-App",
    description:
      "An amateur storm-tracker wants current weather data from all 50 states. A current-conditions weather lookup where a user selects any US state or territory from a dropdown and sees live data pulled from the Open-Meteo API for that location's capital. Each selection triggers a fetch using that state's stored coordinates, returning temperature, humidity, wind speed, snowfall, day/night status, and the reading's timestamp — with timezone resolved automatically per location so the data reflects local conditions rather than the viewer's own clock.",
    demo: "WeatherApp",
    tech: ["react", "vite", "claude"],
    methods: ["Mini-App", "API"],
  },
  {
    title: "A Random Quote Generator API Mini-App",
    description:
      "A student wants inspirational quotes on-demand. A random quote generator where clicking a button fetches a fresh inspirational quote and its author from the DummyJSON API and displays them on the page. Unlike a fetch that runs automatically on load, this one is triggered entirely by the user's click, with the display held empty until the first quote actually arrives.",
    demo: "QuotesApp",
    tech: ["react", "vite", "claude"],
    methods: ["Mini-App", "API"],
  },
];

// Live banners: each one runs from its own folder, either in public/banners/ or in
// public/apps/banner-projects/banners/ (the banner gallery app).
// Home page only, in a row of 3 above the random projects. Every banner here must be 300x250.
export type Banner = {
  title: string;
  description: string;
  brand: string; // shown as the brand tag
  industry?: string; // optional: shown as a second tag next to the brand
  src: string; // the banner's index.html
  tech: TechKey[];
};

export const banners: Banner[] = [
  {
    title: "Mercedes-Benz Cinderella",
    description:
      "Animated 300×250 HTML5 banner (2021), built on my machine.js GSAP framework.",
    brand: "Mercedes-Benz",
    src: withBase("apps/banner-projects/banners/project-01/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "Dexcom G7 Medicare",
    description:
      "Animated 300×250 HTML5 banner for a Medicare audience, built on my machine.js GSAP framework.",
    brand: "Dexcom",
    src: withBase("banners/dexcom-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "Captain D's Cajun Catfish",
    description:
      "Animated 300×250 HTML5 banner (2023), built on my machine.js GSAP framework.",
    brand: "Captain D's",
    src: withBase("apps/banner-projects/banners/project-03/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
];

// Ad Banners section on the /projects page: each banner runs from its folder in public/banners/.
// Every banner here must be 300x250 (it shows at real size, never scaled). Same shape as `banners`.
export const adBanners: Banner[] = [
  {
    title: "Mercedes-Benz Canada Holiday Offer",
    description:
      "Snowfall particles over a holiday model offer, built on my machine.js GSAP framework and its particles add-on.",
    brand: "Mercedes-Benz",
    industry: "Automotive",
    src: withBase("banners/mb-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "QUVIVIQ ISI Update",
    description:
      "Pharma banner with a scrolling, expandable ISI (Important Safety Information) panel, built on machine.js.",
    brand: "Idorsia",
    industry: "Pharmaceutical",
    src: withBase("banners/quviviq-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "Band-Aid Pro Heal",
    description:
      "Side-by-side wound comparison with an animated day counter, built on machine.js.",
    brand: "Band-Aid",
    industry: "Consumer Health",
    src: withBase("banners/band-aid-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "White Castle Chicken Rings",
    description:
      "Slot-machine jackpot sequence that lands on a price offer, built on machine.js.",
    brand: "White Castle",
    industry: "Food & Beverage",
    src: withBase("banners/wc-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "Captain D's Combos",
    description:
      "Frosted-glass reveal into rotating combo plates, built on machine.js.",
    brand: "Captain D's",
    industry: "Food & Beverage",
    src: withBase("banners/captain-ds-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
  {
    title: "Android Travel",
    description:
      "Phone and app-card sequence, hand-coded with GSAP TimelineLite.",
    brand: "Android",
    industry: "Tech",
    src: withBase("banners/android-300x250/index.html"),
    tech: ["html", "css", "javascript", "gsap"],
  },
];
