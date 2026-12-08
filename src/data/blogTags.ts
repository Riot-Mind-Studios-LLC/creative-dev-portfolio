// Blog tags: the one list every tag comes from.
//   name = what shows on the pills, and what goes in a post's `tags:` line
//   slug = the URL piece for the tag page (/blog/tag/<slug>)
// The filter row shows tags in this order. A post's frontmatter can only use names
// listed here (content.config.ts checks), so a typo fails the build instead of
// quietly creating a new tag.
// To add a tag: add it here, then use its name in a post's `tags:` line.

export const blogTags = [
  { name: "Case Study", slug: "case-study" }, // first: problem-and-fix posts, the ones hiring managers want
  { name: "Banners", slug: "banners" },
  { name: "GSAP", slug: "gsap" },
  { name: "Ad Tech", slug: "ad-tech" },
  { name: "React", slug: "react" },
  { name: "Astro", slug: "astro" },
  { name: "Career", slug: "career" },
  { name: "Education", slug: "education" }, // school and training: URI certificate, Full Sail degrees
  { name: "AI", slug: "ai" },
  { name: "Workflow", slug: "workflow" },
] as const;

export type BlogTagName = (typeof blogTags)[number]["name"];

// tag name → slug, for building links
export const tagSlug = (name: string) => blogTags.find((tag) => tag.name === name)?.slug ?? "";

// the names as a tuple, for the content schema
export const blogTagNames = blogTags.map((tag) => tag.name) as [BlogTagName, ...BlogTagName[]];
