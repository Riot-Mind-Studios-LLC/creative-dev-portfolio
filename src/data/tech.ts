// Tech logos for project cards: one entry per tool, language, or library.
// Logos come from Simple Icons via the react-icons package (react-icons/si).
// Adobe logos aren't in Simple Icons (Adobe had them removed), so Photoshop and
// Illustrator use the Tabler brand icons (react-icons/tb), also inside react-icons.
// Canva has no logo in react-icons, so it uses Tabler's generic palette icon (its name shows on hover).
// Astro renders them to plain SVG at build time, so no React code ships for them.
// To add a tool: find its icon at https://react-icons.github.io/react-icons/icons/si/,
// import it below, and add a key. Then use that key in a project's `tech` list.

import type { IconType } from "react-icons";
import {
  SiAstro,
  SiClaude,
  SiCss,
  SiGit,
  SiGithub,
  SiGnubash,
  SiGsap,
  SiHtml5,
  SiJavascript,
  SiJson,
  SiNotion,
  SiNpm,
  SiPhp,
  SiReact,
  SiSass,
  SiShadcnui,
  SiShopify,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandAdobe, TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbPalette } from "react-icons/tb";

export const tech = {
  html: { label: "HTML5", icon: SiHtml5 },
  css: { label: "CSS3", icon: SiCss },
  sass: { label: "Sass", icon: SiSass },
  javascript: { label: "JavaScript", icon: SiJavascript },
  typescript: { label: "TypeScript", icon: SiTypescript },
  json: { label: "JSON", icon: SiJson },
  gsap: { label: "GSAP (GreenSock)", icon: SiGsap }, // current GSAP logo
  react: { label: "React / JSX", icon: SiReact }, // JSX is React's syntax, so one logo covers both
  vite: { label: "Vite", icon: SiVite },
  tailwind: { label: "Tailwind CSS", icon: SiTailwindcss },
  shadcn: { label: "shadcn/ui", icon: SiShadcnui },
  npm: { label: "NPM", icon: SiNpm },
  astro: { label: "Astro", icon: SiAstro },
  git: { label: "Git", icon: SiGit },
  github: { label: "GitHub", icon: SiGithub },
  php: { label: "PHP", icon: SiPhp },
  adobe: { label: "Adobe Creative Suite", icon: TbBrandAdobe },
  photoshop: { label: "Adobe Photoshop", icon: TbBrandAdobePhotoshop },
  illustrator: { label: "Adobe Illustrator", icon: TbBrandAdobeIllustrator },
  terminal: { label: "Terminal", icon: SiGnubash },
  claude: { label: "Claude AI", icon: SiClaude },
  notion: { label: "Notion", icon: SiNotion },
  shopify: { label: "Shopify", icon: SiShopify },
  canva: { label: "Canva", icon: TbPalette }, // generic icon: no Canva logo in react-icons
} satisfies Record<string, { label: string; icon: IconType }>;

export type TechKey = keyof typeof tech;
