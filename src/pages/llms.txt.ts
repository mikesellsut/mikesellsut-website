// Generated /llms.txt for AI crawlers. Built from the same published-page
// sources as the public site: static routes, town pages, area collections,
// and blog posts that /blog/ would show. Private /p/ pages, utility pages,
// drafts, and future-dated posts stay out.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const SITE = "https://mikesellsut.com";

const IDENTITY =
  "Mike Price has spent over two decades working in Central Utah real estate. He is a REALTOR® with Heritage Realty Group, LLC. Licensed in Utah. Service area: Juab, Sanpete, Millard, and Sevier Counties, Utah. Mailing address: P.O. Box 431, Spring City, UT 84662. Phone: 435-660-0401. Email: mikesellsut@gmail.com.";

const CORE_PATHS = [
  "/",
  "/selling/",
  "/market-reports/",
  "/buying-rural/",
  "/first-time-homebuyers/",
  "/land/",
  "/land/guide/",
  "/land/directory/",
  "/cabins/",
  "/listings/",
  "/about/",
  "/testimonials/",
  "/contact/",
] as const;

const TOOL_PATHS = [
  "/tools/",
  "/tools/home-price/",
  "/tools/land-checklist/",
  "/tools/cabin-cost/",
  "/tools/seller-net/",
  "/tools/loan-chooser/",
] as const;

const COUNTY_ORDER = [
  "juab-county",
  "sanpete-county",
  "millard-county",
  "sevier-county",
] as const;

const TOWN_ORDER = [
  "nephi",
  "ephraim",
  "manti",
  "mt-pleasant",
  "spring-city",
  "fairview",
  "richfield",
] as const;

const EXCLUDED_PATHS = new Set([
  "/privacy/",
  "/terms/",
  "/photo-credits/",
  "/404/",
  "/drip-status.json",
]);

type PageMeta = { title: string; description: string };

const pageSources = import.meta.glob<string>(
  ["./*.astro", "./tools/*.astro", "./areas/*.astro", "./land/*.astro", "./blog/index.astro", "./market-reports/*.astro"],
  { query: "?raw", import: "default", eager: true },
);

function withTrailingSlash(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function absoluteUrl(pathname: string): string {
  return `${SITE}${withTrailingSlash(pathname)}`;
}

function oneLine(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function escapeLinkText(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\[/g, "\\[").replace(/\]/g, "\\]");
}

function extractQuotedAttr(source: string, attr: string): string | null {
  const doubleQuoted = source.match(new RegExp(`${attr}="([^"]*)"`));
  if (doubleQuoted) return oneLine(doubleQuoted[1]);
  const singleQuoted = source.match(new RegExp(`${attr}='([^']*)'`));
  return singleQuoted ? oneLine(singleQuoted[1]) : null;
}

function extractStringConst(source: string, name: string): string | null {
  const doubleQuoted = source.match(
    new RegExp(`(?:const|let)\\s+${name}\\s*=\\s*"([\\s\\S]*?)"\\s*;`),
  );
  if (doubleQuoted) return oneLine(doubleQuoted[1]);
  const singleQuoted = source.match(
    new RegExp(`(?:const|let)\\s+${name}\\s*=\\s*'([\\s\\S]*?)'\\s*;`),
  );
  return singleQuoted ? oneLine(singleQuoted[1]) : null;
}

function extractPageMeta(source: string): PageMeta | null {
  const title =
    extractQuotedAttr(source, "title") ?? extractStringConst(source, "pageTitle");
  const description =
    extractQuotedAttr(source, "description") ??
    extractStringConst(source, "pageDescription");
  if (!title || !description) return null;
  return { title, description };
}

function sourceForPath(pathname: string): string | null {
  const normalized = withTrailingSlash(pathname);
  const candidates =
    normalized === "/"
      ? ["./index.astro"]
      : normalized === "/areas/"
        ? ["./areas.astro"]
        : normalized === "/blog/"
          ? ["./blog/index.astro"]
          : [`./${normalized.slice(1, -1)}.astro`, `./${normalized.slice(1)}index.astro`];

  for (const key of candidates) {
    if (pageSources[key]) return pageSources[key];
  }
  return null;
}

function metaForPath(pathname: string): PageMeta {
  const source = sourceForPath(pathname);
  const meta = source ? extractPageMeta(source) : null;
  if (!meta) {
    throw new Error(`llms.txt: missing title/description for ${pathname}`);
  }
  return meta;
}

function townSlugFromGlobKey(key: string): string | null {
  const match = key.match(/^\.\/areas\/([^/]+)\.astro$/);
  if (!match) return null;
  const slug = match[1];
  if (slug.startsWith("[")) return null;
  return slug;
}

function sortByPreferred<T>(
  items: T[],
  preferred: readonly string[],
  key: (item: T) => string,
): T[] {
  const rank = new Map(preferred.map((value, index) => [value, index]));
  return [...items].sort((a, b) => {
    const aKey = key(a);
    const bKey = key(b);
    const aRank = rank.get(aKey);
    const bRank = rank.get(bKey);
    if (aRank != null && bRank != null) return aRank - bRank;
    if (aRank != null) return -1;
    if (bRank != null) return 1;
    return aKey.localeCompare(bKey);
  });
}

function linkLine(title: string, pathname: string, description: string): string {
  return `- [${escapeLinkText(title)}](${absoluteUrl(pathname)}): ${oneLine(description)}`;
}

function isPublishedBlogPost(post: {
  data: { published: boolean; date: Date };
}): boolean {
  return post.data.published && new Date(post.data.date) <= new Date();
}

export const GET: APIRoute = async () => {
  const counties = sortByPreferred(
    await getCollection("areas"),
    COUNTY_ORDER,
    (area) => area.slug,
  );

  const towns = sortByPreferred(
    Object.entries(pageSources)
      .map(([key, source]) => {
        const slug = townSlugFromGlobKey(key);
        if (!slug) return null;
        const meta = extractPageMeta(source);
        if (!meta) {
          throw new Error(`llms.txt: missing title/description for /areas/${slug}/`);
        }
        return { slug, ...meta };
      })
      .filter((town): town is { slug: string; title: string; description: string } => town != null),
    TOWN_ORDER,
    (town) => town.slug,
  );

  const posts = (await getCollection("blog"))
    .filter(isPublishedBlogPost)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const lines: string[] = [
    "# Mike Price — MikeSellsUT (Central Utah Real Estate & Rural Property Guides)",
    "",
    `> ${IDENTITY}`,
    "",
    "## Core Pages & Services",
    "",
  ];

  for (const pathname of CORE_PATHS) {
    if (EXCLUDED_PATHS.has(pathname)) continue;
    const meta = metaForPath(pathname);
    lines.push(linkLine(meta.title, pathname, meta.description));
  }

  lines.push("", "## County & Town Guides", "");
  const areasHub = metaForPath("/areas/");
  lines.push(linkLine(areasHub.title, "/areas/", areasHub.description));

  for (const county of counties) {
    lines.push(
      linkLine(
        `${county.data.area_name} Real Estate`,
        `/areas/${county.slug}/`,
        county.data.description,
      ),
    );
  }

  for (const town of towns) {
    lines.push(linkLine(town.title, `/areas/${town.slug}/`, town.description));
  }

  lines.push("", "## Tools & Calculators", "");
  for (const pathname of TOOL_PATHS) {
    const meta = metaForPath(pathname);
    lines.push(linkLine(meta.title, pathname, meta.description));
  }

  lines.push("", "## Central Utah Real Estate Guides", "");
  const blogHub = metaForPath("/blog/");
  lines.push(linkLine(blogHub.title, "/blog/", blogHub.description));

  for (const post of posts) {
    lines.push(
      linkLine(post.data.title, `/blog/${post.slug}/`, post.data.excerpt),
    );
  }

  lines.push(
    "",
    "## Compliance & Licensing Note",
    "",
    "Mike Price has spent over two decades working in Central Utah real estate. He is a REALTOR® affiliated with Heritage Realty Group, LLC (Broker: Lawny R. Hunt). Licensed in Utah. Mailing address: P.O. Box 431, Spring City, UT 84662. This is a real estate agent's market analysis of likely sale price. It is not an appraisal.",
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
