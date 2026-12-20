import type { MetadataRoute } from "next";
import { SITE_URL } from "./config";

// Public event site: everything is open to search and AI crawlers (OAI-SearchBot,
// Claude-SearchBot, PerplexityBot, Googlebot, ...). To opt out of model *training* only,
// add rules for GPTBot / ClaudeBot / Google-Extended; search bots are separate user agents.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
