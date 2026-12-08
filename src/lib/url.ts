// withBase: put the site's base path in front of a path inside the site.
// Today the base is "/". When the site deploys to GitHub Pages under
// /creative-dev-portfolio/, astro.config.mjs sets `base` and every link built
// with this helper follows automatically.
// Example: withBase("apps/orrin-strata.html") → "/apps/orrin-strata.html" (or
// "/creative-dev-portfolio/apps/orrin-strata.html" once base is set)
export const withBase = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, ""); // drop a trailing slash
  return `${base}/${path.replace(/^\//, "")}`; // drop a leading slash, then join
};
