import { useEffect } from "react";

const FALLBACK_SITE_URL = "https://oneinamillerevents.org";

/**
 * Canonical site origin. Prefers the VITE_SITE_URL environment variable so
 * published builds always emit the real domain, and falls back to the known
 * production origin when the variable is not defined.
 */
export const SITE_URL = String(
  (import.meta.env.VITE_SITE_URL as string | undefined) || FALLBACK_SITE_URL
).replace(/\/+$/, "");

export const SITE_NAME = "One in a Miller Events";

export const DEFAULT_OG_IMAGE =
  "https://readdy.ai/api/search-image?query=Elegant%20outdoor%20wedding%20celebration%20with%20warm%20golden%20light%2C%20soft%20floral%20details%20and%20refined%20neutral%20earth%20tones%2C%20editorial%20photography&width=1200&height=630&seq=og-one-in-a-miller-events&orientation=landscape";

const DEFAULT_KEYWORDS =
  "wedding planner North Country NY, Upstate NY wedding planner, certified wedding planner, wedding coordination, One in a Miller Events";

export type SeoOptions = {
  /** Unique page title, ideally 60 characters or fewer. */
  title: string;
  /** Page meta description and social description. */
  description: string;
  /** Site-relative path beginning with a slash, e.g. "/blog". */
  path: string;
  /** Open Graph object type. Defaults to "website". */
  type?: "website" | "article";
  /** Absolute share image URL. Defaults to the tag already in the page. */
  image?: string;
  /** Page-specific keyword list. Falls back to the site keyword set. */
  keywords?: string;
  /** Marks non-indexable routes (404). */
  noindex?: boolean;
};

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function readMeta(attribute: "name" | "property", key: string) {
  const el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  return el?.getAttribute("content") || null;
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function clearOwnedRobots() {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="robots"][data-seo-managed="true"]')
    .forEach((el) => el.remove());
}

function setNoindexRobots(content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    'meta[name="robots"][data-seo-managed="true"]'
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", "robots");
    el.dataset.seoManaged = "true";
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Centralised, route-aware head manager for the single-page app. Every page
 * calls this once; each call replaces every managed value so metadata from the
 * previous route can never leak into the next one. Only head tags are touched —
 * nothing visible on the page changes.
 */
export function useSeo({
  title,
  description,
  path,
  type = "website",
  image,
  keywords,
  noindex = false,
}: SeoOptions) {
  useEffect(() => {
    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords || DEFAULT_KEYWORDS);

    const canonicalHref = `${SITE_URL}${path === "/" ? "/" : path}`;
    setCanonical(canonicalHref);

    // Open Graph — per-route title/description/url, shared image source.
    const resolvedImage =
      image || readMeta("property", "og:image") || DEFAULT_OG_IMAGE;

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", canonicalHref);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:image", resolvedImage);

    // Twitter Card
    upsertMeta(
      "name",
      "twitter:card",
      readMeta("name", "twitter:card") || "summary_large_image"
    );
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta(
      "name",
      "twitter:image",
      readMeta("name", "twitter:image") || resolvedImage
    );

    if (noindex) {
      setNoindexRobots("noindex, follow");
    } else {
      clearOwnedRobots();
    }
  }, [title, description, path, type, image, keywords, noindex]);
}

export default useSeo;